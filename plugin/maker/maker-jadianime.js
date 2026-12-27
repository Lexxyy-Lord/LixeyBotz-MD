import { lixeyApi, sendLixeyResult } from '../../lib/lixeyApi.js'
import uploadImage from '../../lib/uploadImage.js'
let handler = async (m, { conn }) => {
  const q = m.quoted ? m.quoted : m
  const mime = (q.msg || q).mimetype || ''
  if (!/image/.test(mime) || /webp/.test(mime)) throw 'Balas gambar.'
  const url = await uploadImage(await q.download())
  await m.reply(global.wait)
  const data = await lixeyApi('/api/ai/anime-converter', { url })
  await sendLixeyResult(conn, m, data, 'Jadi Anime')
}
handler.help = ['jadianime']
handler.tags = ['maker', 'premium']
handler.command = /^(jadianime|toanime)$/i
handler.limit = 25
handler.premium = true
export default handler
