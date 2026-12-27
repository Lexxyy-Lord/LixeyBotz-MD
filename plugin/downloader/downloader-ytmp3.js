import { lixeyApi, collectUrls, findTitle } from '../../lib/lixeyApi.js'

let handler = async (m, { conn, text, usedPrefix, command }) => {
  if (!text) throw `Masukkan URL YouTube.\n\nContoh:\n${usedPrefix + command} https://youtu.be/xxxx`
  await m.reply(global.wait)
  const data = await lixeyApi('/api/downloader/ytmp3', { url: text.trim() })
  const result = data?.result ?? data
  const audio = result?.download || result?.mp3 || result?.url || collectUrls(result).audios[0] || collectUrls(result).others[0]
  if (!audio) throw 'API tidak mengembalikan file audio.'
  const title = result?.title || findTitle(data) || 'YouTube Audio'
  await conn.sendMessage(m.chat, {
    document: { url: audio },
    mimetype: 'audio/mpeg',
    fileName: `${String(title).slice(0, 60)}.mp3`,
    caption: `*Title:* ${title}\n_${global.wm}_`,
  }, { quoted: m })
}

handler.help = ['ytmp3 <url>']
handler.command = /^(ytmp3|yta)$/i
handler.tags = ['downloader']
handler.limit = 10
export default handler
