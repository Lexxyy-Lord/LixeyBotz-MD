import { lixeyApi } from '../../lib/lixeyApi.js'

let handler = async (m, { conn, text, usedPrefix, command }) => {
  if (!text) throw `Contoh:\n${usedPrefix + command} keyword`
  const data = await lixeyApi('/api/nsfw/xnxxsearch', { query: text })
  const result = data?.result ?? data
  const list = Array.isArray(result) ? result : (result?.results || result?.data || [])
  if (!list.length) throw 'Tidak ada hasil untuk kata kunci itu.'
  let teks = `*XNXX RESULTS*\n\n*KEYWORDS:* ${text}\n\n`
  list.slice(0, 12).forEach((i, idx) => {
    teks += `*No* : ${idx + 1}\n*Title* : ${i.title || '-'}\n*Duration* : ${i.duration || '-'}\n*URL* : ${i.url || i.link || '-'}\n\n`
  })
  teks += `Download: ${usedPrefix}xnxxdl <url>\n_${global.wm}_`
  const thumb = list[0]?.thumbnail || list[0]?.thumb
  if (thumb) await conn.sendMessage(m.chat, { image: { url: thumb }, caption: teks }, { quoted: m })
  else await m.reply(teks)
}

handler.help = ['xvideossearch <query>']
handler.tags = ['nsfw', 'premium']
handler.command = /^(xvideossearch|xvsearch)$/i
handler.private = true
handler.limit = 25
handler.premium = true
export default handler
