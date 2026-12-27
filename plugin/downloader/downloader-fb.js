import { lixeyApi, collectUrls, findTitle } from '../../lib/lixeyApi.js'

let handler = async (m, { conn, text, usedPrefix, command }) => {
  if (!text) throw `Contoh: ${usedPrefix + command} https://www.facebook.com/...`
  await m.reply(global.wait)
  const data = await lixeyApi('/api/downloader/facebook', { url: text.trim() })
  const payload = data?.result ?? data
  const { videos, images } = collectUrls(payload)
  if (!videos.length && !images.length) throw 'API tidak mengembalikan media Facebook.'
  const capt = `乂 *FACEBOOK*\n◦ *Title* : ${findTitle(payload) || '-'}\n_${global.wm}_`
  if (videos.length) await conn.sendFile(m.chat, videos[0], 'fb.mp4', capt, m)
  else await conn.sendFile(m.chat, images[0], 'fb.jpg', capt, m)
}

handler.help = ['fb <url>', 'facebook <url>']
handler.tags = ['downloader']
handler.command = /^(fb|facebook|fbdl)$/i
handler.limit = 10
export default handler
