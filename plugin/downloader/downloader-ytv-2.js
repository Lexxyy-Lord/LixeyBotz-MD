import youtube from 'yt-search'
import { lixeyApi, collectUrls, findTitle } from '../../lib/lixeyApi.js'

let handler = async (m, { conn, text, usedPrefix, command }) => {
  if (!text) throw `Masukkan judul atau URL YouTube.\nContoh: ${usedPrefix + command} lofi hip hop`
  await m.reply(global.wait)
  let url = text.trim()
  if (!/^https?:\/\//i.test(url)) {
    const search = await youtube(url)
    const video = search?.videos?.[0]
    if (!video?.url) throw 'Video tidak ditemukan.'
    url = video.url
  }
  const data = await lixeyApi('/api/downloader/ytdl', { url })
  const payload = data?.result ?? data?.data ?? data
  const { videos } = collectUrls(payload)
  if (!videos.length) throw 'API tidak mengembalikan link video.'
  const title = findTitle(payload) || 'YouTube'
  await conn.sendFile(m.chat, videos[0], 'youtube.mp4', `*${title}*\n_${global.wm}_`, m)
}

handler.command = handler.help = ['ytv2']
handler.tags = ['downloader']
handler.limit = 10
export default handler
