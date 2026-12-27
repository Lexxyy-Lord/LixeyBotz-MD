import { lixeyApi, collectUrls, findTitle } from '../../lib/lixeyApi.js'

let handler = async (m, { conn, text, usedPrefix, command }) => {
  if (!text) throw `Contoh: ${usedPrefix + command} https://www.instagram.com/reel/xxxx`
  if (!/instagram\.com/i.test(text)) throw 'URL Instagram tidak valid.'
  await m.reply(global.wait)
  let last = null
  for (const path of ['/api/downloader/instagram', '/api/downloader/instagram-v2', '/api/downloader/instagram-v3']) {
    try {
      const data = await lixeyApi(path, { url: text.trim() })
      const payload = data?.result ?? data
      const { videos, images } = collectUrls(payload)
      if (!videos.length && !images.length) {
        last = new Error('API tidak mengembalikan media Instagram.')
        continue
      }
      const title = findTitle(payload) || 'Instagram'
      const capt = `乂 *INSTAGRAM*\n◦ *Title* : ${title}\n_${global.wm}_`
      if (videos.length) await conn.sendFile(m.chat, videos[0], 'ig.mp4', capt, m)
      else for (const img of images.slice(0, 8)) await conn.sendFile(m.chat, img, 'ig.jpg', capt, m)
      return
    } catch (e) {
      last = e
      if ([401, 403, 429].includes(e.status)) break
    }
  }
  throw last?.message || 'Gagal mengunduh Instagram.'
}

handler.help = ['ig <url>', 'instagram <url>']
handler.tags = ['downloader']
handler.command = /^(ig|instagram|igdl)$/i
handler.limit = 10
export default handler
