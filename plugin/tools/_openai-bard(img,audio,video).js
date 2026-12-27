import { lixeyApi, unwrap } from '../../lib/lixeyApi.js'
import uploadImage from '../../lib/uploadImage.js'
let handler = async (m, { text, usedPrefix, command }) => {
  const q = m.quoted ? m.quoted : m
  const mime = (q.msg || q).mimetype || ''
  if (!/image/.test(mime)) throw `Balas gambar lalu ketik ${usedPrefix + command} pertanyaan`
  const url = await uploadImage(await q.download())
  await m.reply(global.wait)
  const data = await lixeyApi('/api/ai/gemini', { text: `${text || 'Jelaskan gambar ini'}\nGambar: ${url}` })
  const answer = data?.output || unwrap(data)
  await m.reply(String(answer))
}
handler.help = ['bardimg <teks>']
handler.tags = ['ai']
handler.command = /^(bardimg|bardimage)$/i
handler.limit = 10
export default handler
