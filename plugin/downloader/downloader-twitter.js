import { lixeyApi, collectUrls, findTitle } from '../../lib/lixeyApi.js'

let handler = async (m, { conn, text, usedPrefix, command }) => {
  if (!text) throw `Contoh: ${usedPrefix + command} https://x.com/...`
  await m.reply(global.wait)
  const data = await lixeyApi('/api/downloader/twitter', { url: text.trim() })
  const payload = data?.result ?? data
  const { videos, images } = collectUrls(payload)
  if (!videos.length && !images.length) throw 'API tidak mengembalikan media Twitter/X.'
  const capt = `乂 *TWITTER*\n◦ *Title* : ${findTitle(payload) || '-'}\n_${global.wm}_`
  if (videos.length) await conn.sendFile(m.chat, videos[0], 'tw.mp4', capt, m)
  else await conn.sendFile(m.chat, images[0], 'tw.jpg', capt, m)
}

handler.help = ['twitter <url>', 'x <url>']
handler.tags = ['downloader']
handler.command = /^(twitter|xdl|tw)$/i
handler.limit = 10
export default handler
