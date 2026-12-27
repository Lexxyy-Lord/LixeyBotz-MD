import { lixeyApi, sendLixeyResult } from '../../lib/lixeyApi.js'
import uploadImage from '../../lib/uploadImage.js'
let handler = async (m, { conn }) => {
  const q = m.quoted ? m.quoted : m
  const mime = (q.msg || q).mimetype || ''
  if (!/image/.test(mime) || /webp/.test(mime)) throw 'Balas gambar hitam putih.'
  const url = await uploadImage(await q.download())
  await m.reply(global.wait)
  const data = await lixeyApi('/api/tools/colorize', { url })
  await sendLixeyResult(conn, m, data, 'Colorize')
}
handler.help = ['recolor', 'colorize']
handler.tags = ['maker', 'premium']
handler.command = /^(recolor|colorize)$/i
handler.limit = 25
handler.premium = true
export default handler
