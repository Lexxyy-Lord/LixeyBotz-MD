const __dirname = import.meta.dirname
import fs from 'fs'
import path from 'path'

const LABELS = {
  ai: 'MENU AI', main: 'MENU UTAMA', downloader: 'MENU DOWNLOADER',
  database: 'MENU DATABASE', rpg: 'MENU RPG', rpgG: 'MENU RPG GUILD',
  sticker: 'MENU STIKER', advanced: 'ADVANCED', xp: 'MENU EXP',
  fun: 'MENU FUN', game: 'MENU GAME', github: 'MENU GITHUB',
  group: 'MENU GROUP', image: 'MENU IMAGE', info: 'MENU INFO',
  internet: 'MENU INTERNET', islamic: 'MENU ISLAMI', kerang: 'MENU KERANG',
  maker: 'MENU MAKER', news: 'MENU NEWS', owner: 'MENU OWNER',
  voice: 'PENGUBAH SUARA', quotes: 'MENU QUOTES', store: 'MENU STORE',
  stalk: 'MENU STALK', shortlink: 'SHORT LINK', tools: 'MENU TOOLS',
  search: 'MENU SEARCH', user: 'MENU USER (OWNER)', premium: 'MENU PREMIUM',
  absen: 'MENU ABSEN', econ: 'MENU EKONOMI', nsfw: 'MENU NSFW',
  anime: 'MENU ANIME', drama: 'MENU DRAMA', film: 'MENU FILM', music: 'MENU MUSIC',
  canvas: 'MENU CANVAS', converter: 'MENU CONVERTER', uploader: 'MENU UPLOADER',
  farming: 'MENU FARMING', games: 'MENU GAMES', stalker: 'MENU STALKER',
}
const NORMALIZE = {
  islam: 'islamic', grup: 'group', adminry: 'group', inownerfo: 'owner',
  rpgabsen: 'rpg', prem: 'premium', cerpen: 'fun',
}
const ALIASES = {
  islam: 'islamic', islami: 'islamic', stalker: 'stalker',
  grup: 'group', convert: 'sticker', utama: 'main', semua: 'all',
}
const ORDER = ['main', 'ai', 'downloader', 'search', 'anime', 'drama', 'film', 'music',
  'tools', 'maker', 'canvas', 'converter', 'uploader', 'sticker',
  'fun', 'game', 'games', 'rpg', 'rpgG', 'group', 'info', 'internet', 'islamic',
  'image', 'news', 'quotes', 'kerang', 'voice', 'stalk', 'stalker', 'shortlink',
  'farming', 'store', 'database', 'xp', 'premium', 'advanced', 'github', 'absen',
  'econ', 'nsfw', 'user', 'owner']

const normTag = (t) => NORMALIZE[String(t || '').trim()] || String(t || '').trim()

function collectCategories() {
  const cats = new Map()
  for (const plugin of Object.values(global.plugins || {})) {
    if (!plugin || plugin.disabled || !plugin.help || !plugin.tags) continue
    const helps = (Array.isArray(plugin.help) ? plugin.help : [plugin.help]).filter(Boolean)
    const tags = (Array.isArray(plugin.tags) ? plugin.tags : [plugin.tags]).map(normTag).filter(Boolean)
    if (!helps.length || !tags.length) continue
    for (const tag of tags) {
      if (!cats.has(tag)) cats.set(tag, [])
      for (const h of helps) {
        cats.get(tag).push({ help: h, prefix: 'customPrefix' in plugin, limit: plugin.limit, premium: plugin.premium })
      }
    }
  }
  const keys = [...cats.keys()].filter(k => cats.get(k).length)
  keys.sort((a, b) => {
    const ia = ORDER.indexOf(a), ib = ORDER.indexOf(b)
    if (ia !== -1 && ib !== -1) return ia - ib
    if (ia !== -1) return -1
    if (ib !== -1) return 1
    return a.localeCompare(b)
  })
  return { cats, keys }
}

let handler = async (m, { conn, usedPrefix: _p, args = [] }) => {
  let name = `@${m.sender.split`@`[0]}`
  let teks = (args[0] || '').toLowerCase()
  teks = ALIASES[teks] || teks
  const d = new Date(new Date().toLocaleString('en-US', { timeZone: 'Asia/Jakarta' }))
  const date = d.toLocaleDateString('id', { day: 'numeric', month: 'long', year: 'numeric' })
  const time = d.toLocaleTimeString('id', { hour: 'numeric', minute: 'numeric', second: 'numeric' })
  const uptime = clockString(process.uptime() * 1000)
  const { cats, keys } = collectCategories()

  const jam=d.getHours(); const sapaan=jam<11?'Selamat pagi':jam<15?'Selamat siang':jam<19?'Selamat sore':'Selamat malam'
  const user=global.db?.data?.users?.[m.sender]||{}; const ownerNums=[global.numberowner,...(global.owner||[])].map(x=>String(Array.isArray(x)?x[0]:x).replace(/[^0-9]/g,'')); const isOwner=ownerNums.includes(m.sender.split('@')[0]); const isPrem=isOwner||user.premium||Number(user.premiumTime)>Date.now()
  const status=isOwner?'Owner 👑':isPrem?'Premium 👑':'Gratis'; const limit=isOwner||isPrem?'∞':(user.limit??50); const total=Object.values(global.plugins||{}).filter(p=>p&&!p.disabled).length
  const before = `╭─「 ${global.wm||'© LixeyBotz'} 」\n│\n│ ${sapaan}, ${name} 👋\n│ Status : ${status}\n│ Limit  : ${limit}\n│ Owner  : ${global.nameowner||'Owner'}\n│ Uptime : ${uptime}\n│\n│ 📅 ${date}\n│ 🕖 ${time} WIB · Prefix [ ${_p} ]\n╰──────────────────`
  const after = `Ⓟ = premium`

  const renderCategory = (tag) => {
    let out = `╭─「 ${tag.toUpperCase()} 」\n│\n`
    const seen = new Set()
    for (const item of cats.get(tag) || []) {
      const cmd = item.prefix ? item.help : _p + item.help
      if (seen.has(cmd)) continue
      seen.add(cmd)
      out += `│ ◦ ${cmd}${item.premium ? ' (Ⓟ)' : ''}\n`
    }
    return out + '│\n╰──────────────────\n'
  }

  let text
  if (!teks) {
    const EMOJI={ai:'🧠',tools:'🛠️',anime:'🎌',music:'🎵',premium:'👑',downloader:'⬇️',search:'🔍',sticker:'🎨',fun:'🎉',game:'🎮',games:'🎮',group:'👥',info:'ℹ️',islamic:'🕌',maker:'🖼️',canvas:'🎨',film:'🎬',drama:'📺',owner:'👑',main:'🏠',rpg:'⚔️',nsfw:'🔞',converter:'🔄',uploader:'⬆️',farming:'🌾',stalker:'🕵️',store:'🛒',internet:'🌐',database:'🗄️',xp:'⭐',news:'📰',quotes:'💬',voice:'🎙️',image:'🖼️',github:'🐙',absen:'📋',econ:'💰',user:'👤',advanced:'⚙️',kerang:'🐚',stalk:'🕵️',shortlink:'🔗',rpgG:'⚔️'}
    text = `${before}\n\n╭─「 POPULER 」\n│ ◦ ${_p}ai    ◦ ${_p}tt    ◦ ${_p}sticker\n╰─ Coba langsung, tanpa menu\n\n╭─「 KATEGORI 」\n`
    for (const tag of keys) text += `│ ${EMOJI[tag]||'◦'} ${_p}menu ${tag.toUpperCase().padEnd(12)} ${String(cats.get(tag).length).padStart(3)} fitur\n`
    text += `╰─ Total: ${total.toLocaleString('id-ID')} command`
  } else if (teks === 'all') {
    text = before + '\n\n' + keys.map(renderCategory).join('\n') + '\n' + after
  } else if (cats.has(teks) && cats.get(teks).length) {
    text = before + '\n\n' + renderCategory(teks) + '\n' + after
  } else {
    return m.reply(`Menu "${teks}" tidak tersedia atau kosong.\nKategori yang ada: ${keys.join(', ')}\nKetik ${_p}menu untuk daftar menu.`)
  }

  const bannerCandidates = [
    path.join(__dirname, '../media/system/menu.jpg'),
    path.join(__dirname, '../../media/system/menu.jpg'),
  ]
  const bannerPath = bannerCandidates.find(p => fs.existsSync(p))
  const image = bannerPath ? fs.readFileSync(bannerPath)
    : (global.thumb ? { url: global.thumb } : null)
  if (image) {
    await conn.sendMessage(m.chat, { image, caption: text, mentions: [m.sender] }, { quoted: m })
  } else {
    await conn.sendMessage(m.chat, { text, mentions: [m.sender] }, { quoted: m })
  }
}

handler.help = ['menu']
handler.tags = ['main']
handler.command = /^(menu|help|\?)$/i
handler.exp = 3

export default handler

function clockString(ms) {
  if (isNaN(ms)) return '--'
  let h = Math.floor(ms / 3600000)
  let m = Math.floor(ms / 60000) % 60
  let s = Math.floor(ms / 1000) % 60
  return [h, m, s].map(v => v.toString().padStart(2, '0')).join(':')
}
