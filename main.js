// main.js — entry bot LixeyBotz (terbuka, tanpa obfuscate).
// Menjembatani zapo-js ke bentuk socket yang dipakai lib/simple.js dan handler.js.
// Sesi WhatsApp tetap di sessions/state.sqlite dengan sessionId "sessions".

import './config.js'

import fs from 'fs'
import path from 'path'
import os from 'os'
import { spawn } from 'child_process'
import { pathToFileURL, fileURLToPath } from 'url'
import { EventEmitter } from 'node:events'
import yargs from 'yargs/yargs'
import lodash from 'lodash'
import syntaxError from 'syntax-error'
import chalk from 'chalk'
import qrcode from 'qrcode'
import mongoDB from './lib/mongoDB.js'
import simple, { generateMessageID } from './lib/simple.js'
import { WaClient, createStore, createNoopLogger, fetchLatestWaWebVersion as fetchWaVersion } from 'zapo-js'
import { createSqliteStore } from '@zapo-js/store-sqlite'
import { createMediaProcessor } from '@zapo-js/media-utils'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const TEST_LOAD = process.env.LIXEY_TEST_LOAD === '1'

// Dipakai lib/simple.js untuk thumbnail, waveform, dan voice note.
global.mediaProcessor = createMediaProcessor()

const GROUP_ACTION_MAP = {
    add: 'add',
    remove: 'remove',
    promote: 'promote',
    demote: 'demote',
    linked_group_promote: 'promote',
    linked_group_demote: 'demote',
    invite: 'add',
    change_number: 'remove',
}

// Stub Baileys yang masih dibaca handler untuk perubahan grup.
const GROUP_STUB_MAP = {
    subject: { type: 21, params: (ev) => [ev.subject] },
    invite: { type: 23, params: (ev) => [ev.code] },
    revoke_invite: { type: 23, params: (ev) => [ev.code] },
    description: { type: 24, params: (ev) => [ev.description] },
    restrict: { type: 25, params: (ev) => [ev.enabled ? 'on' : 'off'] },
    announce: { type: 26, params: (ev) => [ev.enabled ? 'on' : 'off'] },
}

const PAIRING_ALPHABET = '123456789ABCDEFGHJKLMNPQRSTVWXYZ'
const DEFAULT_PREFIX_CHARS = '\u200exzXZ/i!#$%+\u00a3\u00a2\u20ac\u00a5^\u00b0=\u00b6\u2206\u00d7\u00f7\u03c0\u221a\u2713\u00a9\u00ae:;?&.\\-'

function createConsoleLogger(level = 'info') {
    const order = { trace: 10, debug: 20, info: 30, warn: 40, error: 50 }
    const min = order[level] ?? 30
    const logger = {
        level,
        trace(message) { if (min <= 10) console.debug(message) },
        debug(message) { if (min <= 20) console.debug(message) },
        info(message) { if (min <= 30) console.log(message) },
        warn(message) { if (min <= 40) console.warn(message) },
        error(message) { if (min <= 50) console.error(message) },
        child() { return logger },
    }
    return logger
}

function decodeJid(jid) {
    if (!jid) return jid
    if (/:\d+@/gi.test(jid)) {
        const user = String(jid).split(':')[0]
        const server = String(jid).split('@')[1]
        return user && server ? `${user}@${server}` : jid
    }
    return jid
}

// Ubah event pesan zapo menjadi bentuk messages.upsert yang dibaca handler.
function translateMessageEvent(event) {
    const key = event.key || {}
    return {
        key: {
            remoteJid: key.remoteJid || event.chatJid,
            fromMe: !!key.fromMe,
            id: key.id || event.stanzaId,
            participant: key.participant || event.participant,
            ...(key.isGroup != null ? { isGroup: key.isGroup } : {}),
            ...(key.participantAlt ? { participantPn: key.participantAlt } : {}),
            ...(key.remoteJidAlt ? { remoteJidPn: key.remoteJidAlt } : {}),
        },
        message: event.message,
        pushName: event.pushName,
        messageTimestamp: event.timestampSeconds ? { low: event.timestampSeconds } : undefined,
        ...(event.messageStubType != null ? { messageStubType: event.messageStubType } : {}),
        ...(event.messageStubParameters ? { messageStubParameters: event.messageStubParameters } : {}),
    }
}

function normalizeCustomPairingCode(code) {
    if (!code) return undefined
    const cleaned = String(code).replace(/-/g, '').toUpperCase().split('').filter((ch) => PAIRING_ALPHABET.includes(ch)).join('')
    return cleaned.length === 8 ? cleaned : undefined
}

function randomPairingCode() {
    return Array.from({ length: 8 }, () => PAIRING_ALPHABET[Math.floor(Math.random() * PAIRING_ALPHABET.length)]).join('')
}

function formatPairingCode(code) {
    return String(code || '').match(/.{1,4}/g)?.join('-') || String(code || '')
}

// Nomor pairing sah: digit saja, minimal 10, tanpa huruf placeholder seperti 628xxxxxxxxxx.
function readBotNumber(value) {
    const raw = String(value || '').trim()
    if (!raw || /x/i.test(raw)) return ''
    const digits = raw.replace(/\D/g, '')
    return digits.length >= 10 ? digits : ''
}

async function fetchLatestWaWebVersion() {
    try {
        const latest = await fetchWaVersion()
        return { version: latest.parts, isLatest: true }
    } catch {
        return { version: [2, 3000, 10179], isLatest: false }
    }
}

function buildSqliteStore(authDir) {
    fs.mkdirSync(authDir, { recursive: true })
    const sqlitePath = path.join(authDir, 'state.sqlite')
    return createStore({
        backends: { sqlite: createSqliteStore({ path: sqlitePath }) },
        providers: {
            auth: 'sqlite',
            signal: 'sqlite',
            preKey: 'sqlite',
            session: 'sqlite',
            identity: 'sqlite',
            senderKey: 'sqlite',
            appState: 'sqlite',
            privacyToken: 'sqlite',
            messages: 'sqlite',
            threads: 'sqlite',
            contacts: 'sqlite',
        },
    })
}

// Socket kompatibel Baileys di atas WaClient. Dipakai simple.attach dan lib/cluster.js.
export function makeWASocketBase(connOptions = {}) {
    const logger = connOptions.logger || createNoopLogger()
    if (typeof logger.child !== 'function') logger.child = () => logger

    const authDir = connOptions.authDir || connOptions.sessionDir || 'sessions'
    if (!connOptions.store) {
        connOptions.store = connOptions.storeFactory ? connOptions.storeFactory() : buildSqliteStore(authDir)
    }

    const version = connOptions.version
        ? (Array.isArray(connOptions.version) ? connOptions.version.join('.') : String(connOptions.version))
        : undefined
    // sessionId harus sama dengan nama folder sesi. Menggantinya membuat kredensial lama tidak terbaca.
    const sessionId = connOptions.sessionId || connOptions.authFile || path.basename(authDir)

    const client = new WaClient({
        store: connOptions.store,
        sessionId,
        ...(version ? { version } : {}),
        markOnlineOnConnect: connOptions.markOnlineOnConnect ?? true,
        ...(connOptions.keepAliveIntervalMs ? { keepAliveIntervalMs: connOptions.keepAliveIntervalMs } : {}),
        ...(connOptions.deviceBrowser || connOptions.browser
            ? { deviceBrowser: String(connOptions.deviceBrowser || connOptions.browser).toLowerCase() }
            : {}),
        ...(connOptions.recoverFromClientTooOld != null
            ? { recoverFromClientTooOld: connOptions.recoverFromClientTooOld }
            : {}),
        ...(global.mediaProcessor ? {
            media: {
                processor: global.mediaProcessor,
                generateThumbnail: true,
                generateWaveform: true,
                normalizeVoiceNote: true,
            },
        } : {}),
    }, logger)

    const conn = {
        _client: client,
        ev: new EventEmitter(),
        logger,
        isLid: new Map(),
        chats: {},
        ws: {
            readyState: 1,
            close() {
                client.disconnect().catch(() => {})
            },
        },
        decodeJid,
    }
    conn.ev.setMaxListeners(0)

    Object.defineProperty(conn, 'user', {
        configurable: true,
        get() {
            const creds = client.getCredentials()
            if (!creds?.meJid) return null
            const id = creds.meJid
            return {
                id,
                jid: id,
                name: creds.meDisplayName || creds.pushName || '',
                verifiedName: creds.meDisplayName || '',
                device: id.split(':')[1],
            }
        },
    })

    Object.defineProperty(conn, 'authState', {
        configurable: true,
        get() {
            const state = client.getState ? client.getState() : { registered: false }
            const creds = client.getCredentials()
            return {
                creds: {
                    registered: !!(state?.registered ?? !!creds?.meJid),
                    me: creds?.meJid ? { id: creds.meJid, lid: creds.meLid } : undefined,
                    meLid: creds?.meLid,
                    pushName: creds?.meDisplayName || creds?.pushName,
                },
                keys: {},
            }
        },
    })

    client.on('connection', (update) => {
        conn.ws.readyState = update.status === 'open' ? 1 : update.status === 'close' ? 3 : 0
        if (update.status === 'open') {
            conn.ev.emit('connection.update', {
                connection: 'open',
                isNewLogin: !!update.isNewLogin,
                lastDisconnect: undefined,
            })
        } else if (update.status === 'close') {
            conn.ev.emit('connection.update', {
                connection: 'close',
                isNewLogin: false,
                isLogout: !!update.isLogout,
                lastDisconnect: {
                    error: new Error(update.reason || 'connection closed'),
                    reason: update.reason,
                    code: update.code,
                },
            })
        } else {
            conn.ev.emit('connection.update', { connection: 'connecting', isNewLogin: false })
        }
    })

    client.on('auth_qr', ({ qr }) => {
        conn.ev.emit('connection.update', { qr })
    })

    client.on('auth_pairing_required', (event) => {
        client._zapoPairingReady = true
        conn.ev.emit('connection.update', {
            pairingRequired: true,
            forceManual: !!event?.forceManual,
        })
    })

    client.on('auth_pairing_code', ({ code }) => {
        conn.ev.emit('connection.update', { pairingCode: code })
    })

    client.on('auth_paired', ({ credentials }) => {
        conn.ev.emit('creds.update', credentials)
    })

    client.on('message', (event) => {
        const message = translateMessageEvent(event)
        conn.ev.emit('messages.upsert', { messages: [message], type: 'notify' })
        if (event.pushName) {
            for (const jid of [event.key?.participantAlt, event.key?.remoteJidAlt, event.key?.participant, event.key?.remoteJid]) {
                if (!jid || typeof jid !== 'string') continue
                const id = conn.decodeJid(jid)
                if (!id || id.endsWith('@g.us') || id.endsWith('@broadcast') || id.endsWith('@newsletter')) continue
                if (!conn.chats[id]) conn.chats[id] = { id }
                if (!conn.chats[id].name && !conn.chats[id].notify) conn.chats[id].name = event.pushName
            }
        }
        if (event.key?.fromMe) conn.ev.emit('message_send', { messages: [message] })
    })

    client.on('message_protocol', (event) => {
        const protocol = event.protocolMessage
        if (!protocol || protocol.type !== 0) return
        const key = protocol.key || {}
        // Nama event mengikuti template lama: handler diikat ke "message.delete".
        conn.ev.emit('message.delete', {
            remoteJid: key.remoteJid || event.key?.remoteJid,
            fromMe: !!key.fromMe,
            id: key.id,
            participant: key.participant || event.key?.participant,
        })
    })

    client.on('group', (event) => {
        const groupJid = event.groupJid || event.chatJid
        const action = GROUP_ACTION_MAP[event.action]
        if (action && event.participants?.length) {
            conn.ev.emit('group-participants.update', {
                id: groupJid,
                participants: event.participants.map((p) => p.jid || p.lidJid || p.phoneJid).filter(Boolean),
                action,
                author: event.authorJid,
            })
        }
        if (['subject', 'description', 'restrict', 'announce'].includes(event.action)) {
            conn.ev.emit('groups.update', [{
                id: groupJid,
                ...(event.action === 'subject' ? { subject: event.subject } : {}),
                ...(event.action === 'description' ? { desc: event.description } : {}),
                ...(event.action === 'restrict' ? { restrict: event.enabled } : {}),
                ...(event.action === 'announce' ? { announce: event.enabled } : {}),
            }])
        }
        const stub = GROUP_STUB_MAP[event.action]
        if (stub && groupJid) {
            conn.ev.emit('messages.upsert', {
                messages: [{
                    key: {
                        remoteJid: groupJid,
                        fromMe: false,
                        id: generateMessageID(),
                        ...(event.authorJid ? { participant: event.authorJid } : {}),
                    },
                    message: { conversation: '' },
                    pushName: '',
                    messageTimestamp: { low: Math.floor(Date.now() / 1000) },
                    messageStubType: stub.type,
                    messageStubParameters: stub.params(event).filter((item) => item != null),
                }],
                type: 'notify',
            })
        }
    })

    client.on('presence', (event) => {
        const chatJid = event.chatJid
        const attrs = event.rawNode?.attrs || {}
        const from = attrs.from || chatJid
        if (!chatJid || !from) return
        conn.ev.emit('presence.update', {
            id: chatJid,
            presences: {
                [from]: {
                    lastKnownPresence: attrs.type || 'available',
                    ...(event.lastSeen?.kind === 'timestamp' ? { lastSeen: event.lastSeen.unixSeconds } : {}),
                },
            },
        })
    })

    client.on('receipt', (event) => {
        conn.ev.emit('message.receipt.update', event)
    })

    client.on('chatstate', (event) => {
        conn.ev.emit('chatstate.update', event)
    })

    client.on('call', (event) => {
        const call = {
            id: event.callId,
            from: event.callerPnJid || event.senderLidJid || event.callCreatorJid,
            status: event.type,
            isVideo: event.isVideo,
            groupJid: event.groupJid,
            timestamp: event.timestampSeconds,
        }
        conn.ev.emit('call', [call].filter((item) => item.id && item.from))
    })

    client.on('picture', (event) => {
        conn.ev.emit('picture.update', event)
        const jid = event.chatJid || event.targetJid
        if (jid && jid.endsWith('@g.us') && ['set', 'delete', 'set_avatar'].includes(event.action)) {
            conn.ev.emit('messages.upsert', {
                messages: [{
                    key: {
                        remoteJid: jid,
                        fromMe: false,
                        id: generateMessageID(),
                        ...(event.authorJid ? { participant: event.authorJid } : {}),
                    },
                    message: { conversation: '' },
                    pushName: '',
                    messageTimestamp: { low: Math.floor(Date.now() / 1000) },
                    messageStubType: 22,
                    messageStubParameters: [event.action],
                }],
                type: 'notify',
            })
        }
    })

    conn.requestPairingCode = async (phoneNumber, customCode) => {
        const state = client.getState ? client.getState() : { registered: false }
        if (!state.registered && !client._zapoPairingReady) {
            try {
                await client.connect()
            } catch (error) {
                logger?.error?.(error)
            }
            await new Promise((resolve) => {
                client.once('auth_pairing_required', () => {
                    client._zapoPairingReady = true
                    resolve()
                })
                setTimeout(resolve, 15000)
            })
        }

        const phone = String(phoneNumber).replace(/\D/g, '')
        const code = normalizeCustomPairingCode(customCode)
        let lastError
        for (let attempt = 0; attempt < 15; attempt++) {
            try {
                // true = WhatsApp menampilkan notifikasi di HP; kode juga dicetak di console panel.
                return await client.auth.requestPairingCode(phone, true, code)
            } catch (error) {
                lastError = error
                if (error?.message?.includes('not connected')) {
                    logger?.warn?.(`client not connected yet (attempt ${attempt + 1}/15), retrying in 2s...`)
                    await new Promise((resolve) => setTimeout(resolve, 2000))
                    continue
                }
                throw error
            }
        }
        throw lastError
    }

    conn.connect = () => client.connect()
    conn.disconnect = () => client.disconnect()
    conn.logout = (reason) => client.logout(reason)
    conn._store = connOptions.store
    conn._sessionId = sessionId
    return conn
}

// --- startup ---

global.opts = new Object(yargs(process.argv.slice(2)).exitProcess(false).parse())
const authFile = `${global.opts._[0] || 'sessions'}`
const storeSqlitePath = path.join(authFile, 'state.sqlite')
global.isInit = !fs.existsSync(storeSqlitePath)
if (!TEST_LOAD) fs.mkdirSync(authFile, { recursive: true })

let waVersion = [2, 3000, 10179]
if (!TEST_LOAD) {
    const latest = await fetchLatestWaWebVersion()
    waVersion = latest.version
    console.log(chalk.magenta(`-- using WA v${waVersion.join('.')}${latest.isLatest ? '' : ' (fallback)'} --`))
}

export const connectionOptions = {
    authDir: authFile,
    sessionId: authFile,
    markOnlineOnConnect: true,
    keepAliveIntervalMs: 10000,
    recoverFromClientTooOld: true,
    browser: 'chrome',
    version: waVersion,
    logger: createNoopLogger(),
}

let low
try {
    low = await import('lowdb')
} catch {
    low = await import('./lib/lowdb.js')
}
const { Low, JSONFile } = low

global.API = (name, endpoint = '/', query = {}, apikey) => {
    const base = name in global.APIs ? global.APIs[name] : name
    const params = { ...query, ...(apikey ? { [apikey]: global.APIKeys[base] } : {}) }
    const qs = Object.keys(params).length ? `?${new URLSearchParams(params)}` : ''
    return `${base}${endpoint}${qs}`
}
global.timestamp = { start: new Date() }
const prefixSource = global.opts.prefix || DEFAULT_PREFIX_CHARS
global.prefix = new RegExp('^[' + String(prefixSource).replace(/[|\\{}()[\]^$+*?.\-\\^]/g, '\\$&') + ']')

const dbName = `${global.opts._[0] ? `${global.opts._[0]}_` : ''}database`
const dbDir = path.join(__dirname, 'database')
fs.mkdirSync(dbDir, { recursive: true })
const dbPath = path.join(dbDir, dbName)

// Database yang sama dengan main lama: sqlite di database/, migrasi dari database.json bila tabel masih kosong.
global.db = new Low(
    /https?:\/\//.test(global.opts.db || '')
        ? new (await import('./lib/cloudDBAdapter.js')).default(global.opts.db)
        : /mongodb/.test(global.opts.db || '')
            ? new mongoDB(global.opts.db)
            : /json/i.test(global.opts.db || '')
                ? new JSONFile(`${dbPath}.json`)
                : new (await import('./lib/sqliteDB.js')).default(`${dbPath}.sqlite`, [`${dbPath}.json`, path.join(__dirname, 'database.json')])
)
global.DATABASE = global.db

global.loadDatabase = async function loadDatabase() {
    if (global.db.READ) {
        return new Promise((resolve) => {
            const timer = setInterval(() => {
                if (!global.db.READ) {
                    clearInterval(timer)
                    resolve(global.db.data == null ? global.loadDatabase() : global.db.data)
                }
            }, 1000)
        })
    }
    if (global.db.data !== null) return
    global.db.READ = true
    await global.db.read()
    global.db.READ = false
    global.db.data = {
        users: {},
        chats: {},
        stats: {},
        msgs: {},
        sticker: {},
        ...(global.db.data || {}),
    }
    global.db.chain = lodash.chain(global.db.data)
}
await global.loadDatabase()

function connectSocket() {
    global.conn = simple.attach(makeWASocketBase(connectionOptions))
    // Logger console supaya log offline resume dari simple.js terlihat di panel.
    global.conn.logger = createConsoleLogger('info')
    global.conn._client.connect().catch((error) => console.error('[WA] connect error:', error?.message || error))
    return global.conn
}

async function waitForCredentials(conn, timeoutMs = 15000) {
    const started = Date.now()
    while (Date.now() - started < timeoutMs) {
        if (conn._client?.getCredentials?.()) return true
        await new Promise((resolve) => setTimeout(resolve, 200))
    }
    return false
}

function sqliteSize() {
    return fs.existsSync(storeSqlitePath) ? fs.statSync(storeSqlitePath).size : 0
}

function resetInvalidSession(reason) {
    console.log(chalk.yellow(reason))
    try { global.conn.ws.close() } catch {}
    fs.rmSync(storeSqlitePath, { force: true })
    fs.rmSync(`${storeSqlitePath}-shm`, { force: true })
    fs.rmSync(`${storeSqlitePath}-wal`, { force: true })
    connectSocket()
    global.isInit = true
}

async function printQr(qr) {
    console.log(await qrcode.toString(qr, { type: 'terminal', small: true }))
    console.log(chalk.yellow('\nJika QR di atas terlalu besar atau pecah, buka tautan ini di browser:'))
    console.log(chalk.blueBright(`https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=${encodeURIComponent(qr)}\n`))
}

let reconnecting = false

async function connectionUpdate(update) {
    const { connection, lastDisconnect, qr, isLogout } = update
    global.timestamp.connect = new Date()
    if (qr && global.useQR) await printQr(qr)
    if (connection === 'close' && !isLogout && this.ws?.readyState !== 0 && !reconnecting) {
        reconnecting = true
        console.log(chalk.yellow('-- koneksi terputus, menyambung ulang --'))
        try {
            await global.reloadHandler(true)
        } catch (error) {
            console.error(error)
        } finally {
            reconnecting = false
        }
    }
    if (connection === 'close' && isLogout) {
        console.log(chalk.red('-- sesi logout. Hapus sessions/ lalu pairing ulang. --'))
    }
    if (global.db.data == null) await global.loadDatabase()
    void lastDisconnect
}

async function requestPairingFromBotNumber(phone) {
    const custom = randomPairingCode()
    console.log(chalk.blueBright(`Meminta kode pairing untuk nomor ${phone} ...`))
    let code
    for (let attempt = 0; attempt < 30; attempt++) {
        try {
            code = await global.conn.requestPairingCode(phone, custom)
            break
        } catch (error) {
            if (error?.message?.includes('not connected')) {
                await new Promise((resolve) => setTimeout(resolve, 1000))
                continue
            }
            throw error
        }
    }
    const shown = formatPairingCode(code)
    console.log('')
    console.log(chalk.bgGreen.black(' KODE PAIRING WHATSAPP '))
    console.log(chalk.greenBright(`Nomor bot : ${phone}`))
    console.log(chalk.greenBright(`Kode      : ${shown}`))
    console.log(chalk.yellow('Di HP: WhatsApp > Perangkat tertaut > Tautkan dengan nomor telepon, lalu masukkan kode di atas.'))
    console.log('')
}

async function startPairingIfNeeded() {
    const creds = global.conn.authState?.creds || {}
    if (creds.registered || creds.me) return

    const phone = readBotNumber(global.botNumber)
    const wantQr = process.argv.includes('--qr')

    if (phone) {
        try {
            await requestPairingFromBotNumber(phone)
        } catch (error) {
            console.log(chalk.red('[Pairing] Failed:'), error?.message || error)
        }
        return
    }

    if (wantQr) {
        global.useQR = true
        console.log(chalk.blueBright('QR Mode is active. Please scan the QR code that will appear below.'))
        console.log(chalk.yellow('global.botNumber masih placeholder atau kosong, jadi pairing memakai QR.'))
        // Sambungkan lagi supaya QR baru terbit setelah flag useQR aktif.
        global.conn._client.connect().catch((error) => console.error('[WA] connect error:', error?.message || error))
        return
    }

    console.log(chalk.red('Sesi belum pairing. Isi global.botNumber di config.js dengan nomor bot (contoh 628xxxxxxxxxx diganti nomor asli),'))
    console.log(chalk.red('atau jalankan dengan --qr bila ingin scan QR. Console panel tidak bisa diketik, jadi nomor harus dari config.'))
}

const pluginsDir = path.join(__dirname, 'plugins')
const isPluginFile = (name) => /\.js$/.test(name)
global.plugins = {}

async function importFresh(filePath) {
    let resolved = path.resolve(filePath)
    if (!fs.existsSync(resolved) && filePath.endsWith('.js')) resolved = path.resolve(filePath)
    const mod = await import(`${pathToFileURL(resolved).href}?update=${Date.now()}`)
    return mod.default || mod
}

async function loadPlugins() {
    const failed = []
    global.plugins = {}
    if (!fs.existsSync(pluginsDir)) {
        console.log(chalk.red(`Folder plugins tidak ditemukan: ${pluginsDir}`))
        return { loaded: 0, failed }
    }
    for (const file of fs.readdirSync(pluginsDir).filter(isPluginFile)) {
        try {
            global.plugins[file] = await importFresh(path.join(pluginsDir, file))
        } catch (error) {
            failed.push({ name: file, error })
            delete global.plugins[file]
        }
    }
    const loaded = Object.keys(global.plugins).length
    if (failed.length === 0) console.log(chalk.green(`✅ ${loaded} plugins loaded`))
    else {
        console.log(chalk.green(`✅ ${loaded} plugins loaded`) + chalk.yellow(` (${failed.length} failed)`))
        for (const item of failed) {
            console.log(chalk.red(`❌ ${item.name}:`))
            if (item.error?.message) console.log(chalk.red(`   ${item.error.message}`))
            if (item.error?.stack) console.log(chalk.gray(item.error.stack.split('\n').slice(1, 4).join('\n')))
        }
    }
    return { loaded, failed }
}

let handlerModule
let handlerBound = false

global.reloadHandler = async function reloadHandler(restartConnection) {
    handlerModule = await importFresh(path.join(__dirname, 'handler.js'))
    const conn = global.conn
    if (restartConnection) {
        try { conn.ws.close() } catch {}
        connectSocket()
    }
    if (conn?.ev && conn.handler) {
        conn.ev.off('messages.upsert', conn.handler)
        conn.ev.off('group-participants.update', conn.participantsUpdate)
        conn.ev.off('message.delete', conn.onDelete)
        conn.ev.off('connection.update', conn.connectionUpdate)
        conn.ev.off('creds.update', conn.credsUpdate)
    }
    if (!conn) return false
    conn.welcome = 'Selamat datang @user di group @subject utamakan baca desk ya \n@desc'
    conn.bye = 'Selamat tinggal @user 👋'
    conn.promote = '@user sekarang admin!'
    conn.demote = '@user sekarang bukan admin!'
    conn.handler = handlerModule.handler.bind(conn)
    conn.participantsUpdate = handlerModule.participantsUpdate.bind(conn)
    conn.onDelete = handlerModule.delete.bind(conn)
    conn.connectionUpdate = connectionUpdate.bind(conn)
    // Store sqlite zapo sudah menulis kredensial sendiri saat berubah.
    conn.credsUpdate = async () => {}
    conn.ev.on('messages.upsert', conn.handler)
    conn.ev.on('group-participants.update', conn.participantsUpdate)
    conn.ev.on('message.delete', conn.onDelete)
    conn.ev.on('connection.update', conn.connectionUpdate)
    conn.ev.on('creds.update', conn.credsUpdate)
    handlerBound = true
    return true
}

global.reload = async (_event, filename) => {
    if (!isPluginFile(filename)) return
    const filePath = path.join(pluginsDir, filename)
    if (fs.existsSync(filePath)) global.conn?.logger?.info?.(`reloading plugin '${filename}'`)
    else {
        global.conn?.logger?.warn?.(`deleted plugin '${filename}'`)
        delete global.plugins[filename]
        return
    }
    const err = syntaxError(fs.readFileSync(filePath), filename, { sourceType: 'module', allowAwaitOutsideFunction: true })
    if (err) {
        console.log(chalk.red(`❌ Plugin '${filename}' syntax error:`))
        console.log(chalk.red(`   ${err}`))
    } else {
        try {
            global.plugins[filename] = await importFresh(filePath)
        } catch (error) {
            console.log(chalk.red(`❌ Plugin '${filename}' failed to reload:`))
            if (error?.message) console.log(chalk.red(`   ${error.message}`))
            if (error?.stack) console.log(chalk.gray(error.stack.split('\n').slice(1, 4).join('\n')))
        } finally {
            global.plugins = Object.fromEntries(Object.entries(global.plugins).sort(([a], [b]) => a.localeCompare(b)))
        }
    }
}
Object.freeze(global.reload)

function startTmpCleaner() {
    if (global.opts.test) return
    setInterval(async () => {
        try {
            if (global.db?.data) await global.db.write()
        } catch (error) {
            console.error('[db] write gagal:', error?.message || error)
        }
        // --autocleartmp, atau perilaku lama: bersihkan tmp kecuali --tmp.
        const shouldClear = global.opts.autocleartmp || !global.opts.tmp
        if (shouldClear && global.support?.find) {
            for (const dir of [os.tmpdir(), 'tmp']) {
                spawn('find', [dir, '-amin', '3', '-type', 'f', '-delete'])
            }
        }
    }, 30 * 1000)
}

async function probeSupport() {
    const run = (cmd, args = []) => new Promise((resolve) => {
        const child = spawn(cmd, args)
        child.on('close', (code) => resolve(code !== 127))
        child.on('error', () => resolve(false))
    })
    const [ffmpeg, ffprobe, ffmpegWebp, convert, magick, gm, find] = await Promise.all([
        run('ffmpeg'),
        run('ffprobe'),
        run('ffmpeg', ['-hide_banner', '-loglevel', 'error', '-filter_complex', 'color', '-frames:v', '1', '-f', 'webp', '-']),
        run('convert'),
        run('magick'),
        run('gm'),
        run('find', ['--version']),
    ])
    global.support = Object.freeze({ ffmpeg, ffprobe, ffmpegWebp, convert, magick, gm, find })
    if (!ffmpeg) global.conn?.logger?.warn?.('Please install ffmpeg for sending videos (pkg install ffmpeg)')
    if (ffmpeg && !ffmpegWebp) global.conn?.logger?.warn?.('Stickers may not animated without libwebp on ffmpeg (--enable-ibwebp while compiling ffmpeg)')
    if (!convert && !magick && !gm) global.conn?.logger?.warn?.('Stickers may not work without imagemagick if libwebp on ffmpeg doesnt isntalled (pkg install imagemagick)')
}

if (TEST_LOAD) {
    // Mode tes: muat plugin tanpa membuka koneksi WhatsApp dan tanpa membuat sessions/.
    const result = await loadPlugins()
    console.log(`[LixeyBotz] tes loader: ${result.loaded} loaded, ${result.failed.length} failed`)
    process.exit(result.failed.length ? 1 : 0)
}

connectSocket()

if (!global.isInit) await waitForCredentials(global.conn)

const credsNow = global.conn.authState?.creds || {}
if (credsNow.registered || credsNow.me) {
    console.log(chalk.green('-- session found, resuming without pairing --'))
}

const size = sqliteSize()
if (!global.isInit && size === 0 && !global.conn.authState?.creds?.registered && !global.conn.authState?.creds?.me) {
    resetInvalidSession('-- state.sqlite is empty (0 bytes), auto reset --')
} else if (!global.isInit && size > 0 && !global.conn.authState?.creds?.registered && !global.conn.authState?.creds?.me) {
    resetInvalidSession('-- state.sqlite exists but no valid credentials, auto reset --')
}

await startPairingIfNeeded()

process.on('uncaughtException', console.error)

await loadPlugins()
fs.watch(pluginsDir, global.reload)
await global.reloadHandler()
startTmpCleaner()
probeSupport().then(() => global.conn?.logger?.info?.('Quick Test Done')).catch(() => {})
