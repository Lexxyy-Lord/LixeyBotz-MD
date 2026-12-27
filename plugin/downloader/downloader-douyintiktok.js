import { lixeyApi, collectUrls, findTitle } from '../lib/lixeyApi.js'

let handler = async (m, { conn, text, usedPrefix, command }) => {
  if (!text) throw `Masukkan URL.\n\nContoh:\n${usedPrefix + command} https://vt.tiktok.com/ZSY8XguF2/`
  const isDouyin = /^(douyin|douyindl)$/i.test(command)
  if (!isDouyin && !/https?:\/\/(?:(?:www|vt|vm|m)\.)?tiktok\.com\/|https?:\/\/(?:www\.)?tt\.site\//i.test(text)) {
    throw 'URL TikTok tidak ditemukan.'
  }
  if (isDouyin && !/https?:\/\/(www\.|v\.)?douyin\.com/i.test(text)) {
    throw 'URL Douyin tidak ditemukan.'
  }

  await m.reply('Sedang memproses video, tunggu sebentar...')
  const endpoints = isDouyin
    ? ['/api/downloader/douyin']
    : ['/api/downloader/tiktok', '/api/downloader/tiktok-v2', '/api/downloader/ssstik', '/api/downloader/tiktok-v4']
  let lastError = null
  for (const endpoint of endpoints) {
    try {
      const data = await lixeyApi(endpoint, { url: text.trim() })
      const payload = data?.data ?? data?.result ?? data
      const { videos, images, others } = collectUrls(payload)
      const video = videos[0] || others.find(u => !/tiktok\.com\/@/i.test(u))
      if (!video && !images.length) {
        lastError = new Error('API tidak mengembalikan link video untuk URL ini.')
        continue
      }
      const title = findTitle(payload)
      let capt = isDouyin ? '乂 *D O U Y I N*' : '乂 *T I K T O K*'
      if (title) capt += `\n◦ *Title* : ${title}`
      capt += `\n_${global.wm || '© LixeyBotz'}_`
      if (video) await conn.sendMessage(m.chat, { video: { url: video }, mimetype: 'video/mp4', caption: capt }, { quoted: m })
      else for (const img of images.slice(0, 10)) await conn.sendFile(m.chat, img, 'tiktok.jpg', capt, m)
      return
    } catch (e) {
      lastError = e
      if ([401, 403, 429].includes(e.status)) break
    }
  }
  throw lastError?.message || 'Gagal mengunduh video.'
}

handler.help = ['tiktok', 'douyin'].map(v => v + ' <url>')
handler.command = /^(tiktok|tt|ttdl|ttnowm|tiktokdl|tiktoknowm|douyin|douyindl)$/i
handler.tags = ['downloader']
handler.limit = 10

export default handler
