import { lixeyApi, collectUrls, findTitle } from '../../lib/lixeyApi.js'
let handler = async (m, { conn, text, usedPrefix, command }) => {
  if (!text) throw `Masukkan URL.\nContoh: ${usedPrefix + command} https://vt.tiktok.com/...`
  await m.reply(global.wait)
  const endpoints = /douyin/i.test(text) ? ['/api/downloader/douyin'] : ['/api/downloader/tiktok', '/api/downloader/tiktok-v2']
  let last = null
  for (const endpoint of endpoints) {
    try {
      const data = await lixeyApi(endpoint, { url: text.trim() })
      const payload = data?.data ?? data?.result ?? data
      const { images, videos } = collectUrls(payload)
      if (!images.length && !videos.length) { last = new Error('Media tidak ditemukan.'); continue }
      const title = findTitle(payload)
      const capt = `乂 *SLIDE*${title ? `\n◦ *Title* : ${title}` : ''}\n_${global.wm}_`
      if (images.length) {
        for (const img of images.slice(0, 10)) await conn.sendFile(m.chat, img, 'slide.jpg', capt, m)
      } else {
        await conn.sendFile(m.chat, videos[0], 'slide.mp4', capt, m)
      }
      return
    } catch (e) { last = e }
  }
  throw last?.message || 'Gagal mengambil slide.'
}
handler.help = ['tiktokslide <url>', 'ttslide <url>']
handler.tags = ['downloader']
handler.command = /^(tiktokslide|ttslide|douyinslide)$/i
handler.limit = 10
export default handler
