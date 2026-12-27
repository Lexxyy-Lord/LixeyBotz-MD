// Runtime plugin katalog Lixey: parsing parameter, fallback varian, kirim hasil asli.
import uploadImage from './uploadImage.js'
import { lixeyApi, lixeyBuffer, unwrap, collectUrls, findTitle, LixeyApiError } from './lixeyApi.js'

const MEDIA_NAMES = /^(file|image|img|audio|video|media|photo|picture|sticker|file1|file2|image1|image2)$/i
const URL_NAMES = /^(url|link|imageurl|imgurl|fileurl|mediaurl|videourl|audiourl)$/i
const TEXT_NAMES = /^(q|query|text|prompt|keyword|search|kata|pesan|question|input)$/i

export function shuffle(list) {
  const arr = [...list]
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[arr[i], arr[j]] = [arr[j], arr[i]]
  }
  return arr
}

export function orderVariants(variants) {
  const ready = variants.filter((v) => String(v.status || 'Ready') === 'Ready')
  const rest = variants.filter((v) => String(v.status || 'Ready') !== 'Ready')
  return [...shuffle(ready.length ? ready : variants), ...shuffle(ready.length ? rest : [])]
}

function shortError(err) {
  const msg = err?.message || String(err || 'Gagal')
  return String(msg).replace(/\s+/g, ' ').slice(0, 220)
}

function usageText(spec, usedPrefix, command) {
  const params = spec.parameters || []
  const bits = params.map((p) => {
    const name = p.name
    return p.required ? `<${name}>` : `[${name}]`
  })
  const exampleBits = params.filter((p) => p.required || p.example).map((p) => {
    if (p.type === 'file') return `${p.name}=<kirim/balas media>`
    let ex = p.example != null && p.example !== '' ? p.example : (p.type === 'number' ? 1 : 'contoh')
    if (p.type === 'number' && !Number.isFinite(Number(ex))) {
      const hit = String(ex).match(/-?\d+(?:\.\d+)?/)
      ex = hit ? hit[0] : 1
    }
    if (p.type === 'boolean' && !/^(true|false|1|0)$/i.test(String(ex))) ex = 'false'
    return params.filter((x) => x.required).length <= 1 && p.required ? String(ex) : `${p.name}=${ex}`
  })
  const lines = [
    `Format: ${usedPrefix + command}${bits.length ? ' ' + bits.join(' ') : ''}`,
  ]
  if (exampleBits.length) lines.push(`Contoh: ${usedPrefix + command} ${exampleBits.join(' ')}`)
  const selects = params.filter((p) => Array.isArray(p.options) && p.options.length)
  for (const p of selects.slice(0, 3)) {
    lines.push(`${p.name}: ${p.options.slice(0, 12).join(', ')}${p.options.length > 12 ? ', ...' : ''}`)
  }
  if (params.some((p) => p.type === 'file' || MEDIA_NAMES.test(p.name) || URL_NAMES.test(p.name))) {
    lines.push('Media: kirim atau balas gambar/video/audio/stiker, atau tempel URL.')
  }
  if (params.filter((p) => p.required).length > 1) {
    lines.push('Beberapa parameter: pisahkan dengan | atau tulis nama=nilai.')
  }
  return lines.join('\n')
}

function parseKeyValues(text) {
  const out = {}
  const re = /([A-Za-z_][\w-]*)\s*=\s*("([^"]*)"|'([^']*)'|[^\s|]+)/g
  let m
  let found = false
  while ((m = re.exec(text))) {
    found = true
    out[m[1]] = m[3] ?? m[4] ?? m[2]
  }
  return found ? out : null
}

function extractUrls(text) {
  return String(text || '').match(/https?:\/\/[^\s]+/gi) || []
}

async function readMedia(m) {
  const src = m.quoted && (m.quoted.download || m.quoted.mimetype) ? m.quoted : m
  const mime = src?.msg?.mimetype || src?.mimetype || ''
  if (!mime || typeof src.download !== 'function') return null
  if (!/image|video|audio|webp|sticker/i.test(mime)) return null
  const buffer = await src.download()
  if (!buffer || !buffer.length) return null
  return { buffer, mime }
}

function coerce(param, value) {
  if (value == null || value === '') return value
  if (param.type === 'number') {
    const n = Number(value)
    if (!Number.isFinite(n)) throw `${param.name} harus angka.`
    return n
  }
  if (param.type === 'boolean') {
    if (/^(1|true|ya|yes|on)$/i.test(String(value))) return true
    if (/^(0|false|tidak|no|off)$/i.test(String(value))) return false
    throw `${param.name} harus true/false.`
  }
  if (param.type === 'select' && Array.isArray(param.options) && param.options.length) {
    const hit = param.options.find((o) => String(o).toLowerCase() === String(value).toLowerCase())
    if (!hit) throw `${param.name} harus salah satu: ${param.options.slice(0, 15).join(', ')}`
    return hit
  }
  return value
}

export async function buildParams(m, text, spec, usedPrefix, command) {
  const params = spec.parameters || []
  const raw = String(text || '').trim() || String(m.quoted?.text || m.quoted?.caption || '').trim()
  const values = {}
  const keyed = raw ? parseKeyValues(raw) : null
  const parts = raw.includes('|') ? raw.split('|').map((s) => s.trim()) : null
  const urls = extractUrls(raw)
  let media = null
  const needsMedia = params.some((p) => p.type === 'file' || MEDIA_NAMES.test(p.name) || URL_NAMES.test(p.name) || /image|file|media/i.test(p.name))
  if (needsMedia) media = await readMedia(m).catch(() => null)

  if (keyed) {
    for (const p of params) {
      if (keyed[p.name] != null) values[p.name] = keyed[p.name]
    }
  } else if (parts && parts.length > 1) {
    params.forEach((p, i) => {
      if (parts[i]) values[p.name] = parts[i]
    })
  } else if (raw) {
    const required = params.filter((p) => p.required)
    if (params.length === 1) {
      values[params[0].name] = raw
    } else {
      for (const p of params) {
        if (p.type === 'select' && Array.isArray(p.options)) {
          const hit = p.options.find((o) => new RegExp(`(?:^|\\s)${String(o).replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(?:\\s|$)`, 'i').test(raw))
          if (hit) values[p.name] = hit
        }
      }
      const urlParam = params.find((p) => URL_NAMES.test(p.name) || p.name === 'url')
      if (urlParam && urls[0] && values[urlParam.name] == null) values[urlParam.name] = urls[0]
      const numParams = params.filter((p) => p.type === 'number' && values[p.name] == null)
      const nums = raw.match(/\b\d+(?:\.\d+)?\b/g) || []
      numParams.forEach((p, i) => {
        if (nums[i] != null && (p.required || nums.length)) values[p.name] = nums[i]
      })
      const textParam = params.find((p) => TEXT_NAMES.test(p.name) && values[p.name] == null)
        || required.find((p) => p.type !== 'file' && p.type !== 'number' && values[p.name] == null)
        || params.find((p) => p.type === 'string' && values[p.name] == null && !URL_NAMES.test(p.name))
      if (textParam && values[textParam.name] == null) {
        let leftover = raw
        if (urlParam && urls[0]) leftover = leftover.replace(urls[0], '').trim()
        if (leftover) values[textParam.name] = leftover
        else if (!urlParam) values[textParam.name] = raw
      }
      if (required.length === 1 && values[required[0].name] == null && required[0].type !== 'file') {
        values[required[0].name] = raw
      }
    }
  }

  if (media) {
    const fileParam = params.find((p) => p.type === 'file' && values[p.name] == null)
    if (fileParam) values[fileParam.name] = media
    else {
      const urlParam = params.find((p) => (URL_NAMES.test(p.name) || /^(image|img|avatar)$/i.test(p.name)) && values[p.name] == null)
      if (urlParam) {
        const uploaded = await uploadImage(media.buffer)
        values[urlParam.name] = uploaded
      }
    }
  }

  for (const p of params) {
    if ((values[p.name] == null || values[p.name] === '') && p.default != null && p.default !== '') {
      values[p.name] = p.default
    }
    if (values[p.name] != null && p.type !== 'file') values[p.name] = coerce(p, values[p.name])
  }

  const variants = spec.variants || [{ parameters: params }]
  const runnable = variants.some((v) => variantReady(v, values))
  if (!runnable) {
    const missing = params.filter((p) => p.required && (values[p.name] == null || values[p.name] === ''))
    throw `Parameter kurang: ${missing.map((p) => p.name).join(', ') || 'input'}\n${usageText(spec, usedPrefix, command)}`
  }
  return { values, media }
}

function variantReady(variant, values) {
  for (const p of variant.parameters || []) {
    if (!p.required) continue
    const v = values[p.name]
    if (v == null || v === '') {
      // File bisa diganti URL publik, URL bisa diisi dari media yang sudah diunggah.
      if (p.type === 'file' && (values.url || values.image || values.imageUrl)) continue
      if ((p.name === 'url' || p.name === 'image' || p.name === 'imageUrl') && (values.file?.buffer || values.image?.buffer)) continue
      return false
    }
  }
  return true
}

function isInvalidResult(data, spec) {
  if (data == null) return true
  if (data?.status === false) return true
  if (data?.buffer && Buffer.isBuffer(data.buffer)) return data.buffer.length < 32
  const kind = spec.responseType || 'json'
  if (kind === 'image' || kind === 'video' || kind === 'audio' || kind === 'sticker') {
    if (data?.buffer) return false
    const urls = collectUrls(unwrap(data) ?? data)
    if (kind === 'video') return !urls.videos.length && !urls.others.length
    if (kind === 'audio') return !urls.audios.length && !urls.others.length
    return !urls.images.length && !urls.others.length && !urls.videos.length
  }
  const payload = unwrap(data)
  if (payload == null || payload === '') return true
  return false
}

async function callVariant(variant, values) {
  const params = variant.parameters || []
  const method = String(variant.method || 'GET').toUpperCase()
  const timeoutMs = /manga-translate|jedag|video|download/i.test(variant.path) ? 120000 : 60000
  const hasFile = params.some((p) => p.type === 'file' && values[p.name]?.buffer)
  if (method === 'POST' && (hasFile || variant.contentType === 'multipart/form-data')) {
    const form = new FormData()
    for (const p of params) {
      const v = values[p.name]
      if (v == null || v === '') continue
      if (p.type === 'file' && v?.buffer) {
        const mime = v.mime || 'application/octet-stream'
        form.append(p.name, new Blob([v.buffer], { type: mime }), `upload.${(mime.split('/')[1] || 'bin').split(';')[0]}`)
      } else if (p.type !== 'file') {
        form.append(p.name, String(v))
      }
    }
    if (variant.responseType && variant.responseType !== 'json') {
      return lixeyBuffer(variant.path, form, { method: 'POST', timeoutMs, fallback: false })
    }
    return lixeyApi(variant.path, form, { method: 'POST', timeoutMs, fallback: false })
  }
  const plain = {}
  for (const p of params) {
    const v = values[p.name]
    if (v == null || v === '' || v?.buffer) continue
    plain[p.name] = v
  }
  // Varian URL: media yang sudah diunggah bisa mengisi url/image.
  if (!plain.url && values.file && typeof values.file === 'string') plain.url = values.file
  if (variant.responseType && variant.responseType !== 'json') {
    return lixeyBuffer(variant.path, plain, { method, timeoutMs, fallback: false })
  }
  return lixeyApi(variant.path, plain, { method, timeoutMs, fallback: false })
}

function cleanText(v) {
  return String(v).replace(/<br\s*\/?>/gi, '\n').replace(/<[^>]+>/g, '').replace(/\n{3,}/g, '\n\n').trim()
}
function pickText(obj, keys) {
  for (const k of keys) {
    const v = obj?.[k]
    if (typeof v === 'string' && v.trim()) return cleanText(v)
    if (typeof v === 'number') return String(v)
    if (v && typeof v === 'object') {
      const inner = pickText(v, ['title', 'name', 'judul', 'english', 'romaji', 'native', 'url', 'link', 'href'])
      if (inner) return inner
    }
  }
  return ''
}
function flatten(value, depth = 0) {
  if (value == null) return ''
  if (typeof value === 'string' || typeof value === 'number' || typeof value === 'boolean') return cleanText(value)
  if (depth > 4) return ''
  if (Array.isArray(value)) {
    return value.slice(0, 15).map((v, i) => {
      if (v && typeof v === 'object') {
        const title = pickText(v, ['title', 'name', 'judul', 'username', 'caption'])
        const url = pickText(v, ['url', 'link', 'href'])
        return `${i + 1}. ${[title, url].filter(Boolean).join(' | ') || flatten(v, depth + 1)}`
      }
      return `${i + 1}. ${flatten(v, depth + 1)}`
    }).join('\n')
  }
  const lines = []
  for (const [k, v] of Object.entries(value)) {
    if (v == null || k === 'raw' || k === 'cookies' || k === 'cookie') continue
    if (typeof v === 'object') {
      const inner = flatten(v, depth + 1)
      if (inner) lines.push(`*${k}*:\n${inner}`)
    } else lines.push(`*${k}*: ${cleanText(v)}`)
  }
  return lines.join('\n')
}

async function sendBuffer(conn, m, buffer, kind, caption) {
  if (kind === 'sticker' || kind === 'image') {
    if (kind === 'sticker') return conn.sendMessage(m.chat, { sticker: buffer }, { quoted: m })
    return conn.sendMessage(m.chat, { image: buffer, caption }, { quoted: m })
  }
  if (kind === 'video') return conn.sendMessage(m.chat, { video: buffer, caption, mimetype: 'video/mp4' }, { quoted: m })
  if (kind === 'audio') return conn.sendMessage(m.chat, { audio: buffer, mimetype: 'audio/mpeg', ptt: false }, { quoted: m })
  return conn.sendMessage(m.chat, { document: buffer, fileName: 'lixey.bin', mimetype: 'application/octet-stream' }, { quoted: m })
}

function kindFromType(type, fallback) {
  const t = String(type || '')
  if (/webp|sticker/.test(t)) return 'sticker'
  if (/image/.test(t)) return 'image'
  if (/video/.test(t)) return 'video'
  if (/audio/.test(t)) return 'audio'
  if (/pdf|zip|octet|msword|document/.test(t)) return 'document'
  return fallback || 'document'
}

export async function sendCatalogResult(conn, m, data, spec) {
  const captionBase = `乂 *${spec.title || spec.command}*\n_${global.wm || '© LixeyBotz'}_`
  const declared = spec.responseType || 'json'
  if (data?.buffer && Buffer.isBuffer(data.buffer)) {
    const kind = declared !== 'json' ? declared : kindFromType(data.contentType, 'document')
    // Jangan kirim video sebagai audio atau sebaliknya.
    const actual = kindFromType(data.contentType, kind)
    const sendKind = (declared === 'video' || declared === 'audio' || declared === 'image' || declared === 'sticker') ? declared : actual
    return sendBuffer(conn, m, data.buffer, sendKind, captionBase)
  }
  const payload = unwrap(data)
  const urls = collectUrls(payload ?? data)
  const title = findTitle(payload) || findTitle(data)
  const capt = cleanText(title ? `${captionBase}\n◦ ${title}` : captionBase)

  if (declared === 'video' || (spec.category === 'downloader' && urls.videos.length)) {
    const video = urls.videos[0] || urls.others.find((u) => /\.(mp4|mov|webm)(\?|$)/i.test(u))
    if (video) return conn.sendMessage(m.chat, { video: { url: video }, mimetype: 'video/mp4', caption: capt }, { quoted: m })
  }
  if (declared === 'audio' || (spec.category === 'music' && urls.audios.length && !urls.videos.length)) {
    const audio = urls.audios[0]
    if (audio) return conn.sendMessage(m.chat, { audio: { url: audio }, mimetype: 'audio/mpeg' }, { quoted: m })
  }
  if (declared === 'image' || declared === 'sticker') {
    const img = urls.images[0] || urls.others[0]
    if (img) {
      if (declared === 'sticker') return conn.sendMessage(m.chat, { sticker: { url: img } }, { quoted: m })
      return conn.sendFile(m.chat, img, 'lixey.jpg', capt, m)
    }
  }
  if (urls.videos.length && !urls.audios.length && spec.category !== 'search' && spec.category !== 'info') {
    return conn.sendMessage(m.chat, { video: { url: urls.videos[0] }, mimetype: 'video/mp4', caption: capt }, { quoted: m })
  }
  if (urls.images.length && urls.images.length <= 4 && !Array.isArray(payload) && spec.category !== 'search') {
    return conn.sendFile(m.chat, urls.images[0], 'lixey.jpg', capt, m)
  }
  if (urls.audios.length && !urls.videos.length && !urls.images.length) {
    return conn.sendMessage(m.chat, { audio: { url: urls.audios[0] }, mimetype: 'audio/mpeg' }, { quoted: m })
  }
  const doc = [...urls.others, ...urls.videos].find((u) => /\.(pdf|zip|docx?|xlsx?|apk)(\?|$)/i.test(u))
  if (doc) {
    return conn.sendMessage(m.chat, { document: { url: doc }, fileName: doc.split('/').pop().split('?')[0], mimetype: 'application/octet-stream', caption: capt }, { quoted: m })
  }

  let text = cleanText(typeof payload === 'string' ? payload : flatten(payload))
  if (!text) text = 'Tidak ada data untuk ditampilkan.'
  if (text.length > 3500) text = text.slice(0, 3500) + '\n…'
  await m.reply(`${capt}\n\n${text}`)
}

export async function runLixeyCommand(m, ctx, spec) {
  const { conn, text, usedPrefix, command } = ctx
  const { values } = await buildParams(m, text, spec, usedPrefix, command)
  await m.reply(global.wait || 'Tunggu...')
  const variants = orderVariants(spec.variants || [])
  let last = null
  for (const variant of variants) {
    if (!variantReady(variant, values)) continue
    try {
      const data = await callVariant(variant, values)
      if (isInvalidResult(data, { ...spec, responseType: variant.responseType || spec.responseType })) {
        last = new Error('Respon API tidak valid.')
        continue
      }
      await sendCatalogResult(conn, m, data, { ...spec, responseType: variant.responseType || spec.responseType, category: variant.category || spec.category })
      return data
    } catch (e) {
      last = e
    }
  }
  throw shortError(last || 'Semua varian endpoint gagal.')
}

export { usageText, LixeyApiError }
