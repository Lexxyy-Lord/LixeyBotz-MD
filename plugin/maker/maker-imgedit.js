import { lixeyApi, sendLixeyResult } from '../../lib/lixeyApi.js'
import uploadImage from '../../lib/uploadImage.js'
const PROMPT = {
  jadidisney: 'ubah menjadi gaya Disney', todisney: 'ubah menjadi gaya Disney',
  jadipixar: 'ubah menjadi gaya Pixar', topixar: 'ubah menjadi gaya Pixar',
  jadicartoon: 'ubah menjadi kartun', tocartoon: 'ubah menjadi kartun',
  jadicyberpunk: 'ubah menjadi cyberpunk', tocyberpunk: 'ubah menjadi cyberpunk',
  imageedit: null, imgedit: null, img2img: null, editimg: null,
}
let handler = async (m, { conn, command, text }) => {
  const q = m.quoted ? m.quoted : m
  const mime = (q.msg || q).mimetype || ''
  if (!/image/.test(mime) || /webp/.test(mime)) throw 'Balas gambar.'
  const prompt = text || PROMPT[command]
  if (!prompt) throw 'Masukkan prompt edit gambar.'
  const url = await uploadImage(await q.download())
  await m.reply(global.wait)
  const data = await lixeyApi('/api/ai/editgambar', { url, prompt })
  await sendLixeyResult(conn, m, data, 'Edit Gambar')
}
handler.help = ['imgedit <prompt>', 'jadidisney', 'jadipixar', 'jadicartoon']
handler.tags = ['maker', 'premium']
handler.command = /^(imgedit|imageedit|img2img|editimg|jadidisney|todisney|jadipixar|topixar|jadicartoon|tocartoon|jadicyberpunk|tocyberpunk)$/i
handler.limit = 25
handler.premium = true
export default handler
