import { lixeyApi, collectUrls, findTitle } from '../../lib/lixeyApi.js'

let handler = async (m, { conn, text, usedPrefix, command }) => {
  if (!text) throw `Masukkan URL YouTube.\n\nContoh:\n${usedPrefix + command} https://youtu.be/xxxx`
  await m.reply(global.wait)
  const data = await lixeyApi('/api/downloader/ytdl', { url: text.trim() })
  const payload = data?.result ?? data
  const { videos } = collectUrls(payload)
  const title = payload?.media?.title || findTitle(payload) || 'YouTube'
  if (!videos.length) throw 'API tidak mengembalikan link video.'
  await conn.sendFile(m.chat, videos[0], 'youtube.mp4', `*${title}*\n_${global.wm}_`, m)
}

handler.help = ['ytmp4 <url>', 'ytv <url>']
handler.tags = ['downloader']
handler.command = /^(ytmp4|ytv|ytvideo)$/i
handler.limit = 10
export default handler
