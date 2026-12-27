import { lixeyApi, sendLixeyResult } from '../../lib/lixeyApi.js'
import uploadImage from '../../lib/uploadImage.js'
let handler = async (m, { conn, command }) => {
  const q = m.quoted ? m.quoted : m
  const mime = (q.msg || q).mimetype || ''
  if (!/image/.test(mime) || /webp/.test(mime)) throw 'Balas gambar.'
  const url = await uploadImage(await q.download())
  const prompt = /gta/i.test(command) ? 'jadikan karakter GTA' : 'jadikan zombie'
  await m.reply(global.wait)
  const data = await lixeyApi('/api/ai/editgambar', { url, prompt })
  await sendLixeyResult(conn, m, data, command)
}
handler.help = ['jadizombie']
handler.tags = ['maker', 'premium']
handler.command = /^(jadizombie)$/i
handler.limit = 25
handler.premium = true
export default handler
