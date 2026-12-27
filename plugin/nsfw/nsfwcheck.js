import { lixeyApi } from '../../lib/lixeyApi.js'
import uploadImage from '../../lib/uploadImage.js'

let handler = async (m, { text, usedPrefix, command }) => {
  let imageUrl = /^https?:\/\//i.test((text || '').trim()) ? text.trim() : ''
  if (!imageUrl) {
    const q = m.quoted ? m.quoted : m
    const mime = (q.msg || q).mimetype || q.mediaType || ''
    if (/image/g.test(mime) && !/webp/g.test(mime)) {
      const buffer = await q.download()
      imageUrl = await uploadImage(buffer)
    }
  }
  if (!imageUrl) throw `Reply gambar atau kirim URL gambar.\n\nContoh:\n${usedPrefix + command} https://example.com/gambar.jpg`
  const data = await lixeyApi('/api/nsfw/nsfwcheck', { image: imageUrl })
  const result = data?.result ?? data
  let capt = '乂 *NSFW CHECK*\n\n'
  if (result && typeof result === 'object') {
    for (const [k, v] of Object.entries(result)) {
      if (v === null || typeof v === 'object') continue
      capt += `◦ *${k}* : ${v}\n`
    }
  } else capt += String(result)
  await m.reply(capt.trim())
}

handler.help = ['nsfwcheck <url/reply gambar>']
handler.tags = ['nsfw', 'premium']
handler.command = /^(nsfwcheck)$/i
handler.limit = 25
handler.premium = true
export default handler
