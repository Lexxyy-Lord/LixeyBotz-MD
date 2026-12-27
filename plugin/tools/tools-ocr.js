import { lixeyApi, unwrap } from '../../lib/lixeyApi.js'

let handler = async (m) => {
  const q = m.quoted ? m.quoted : m
  const mime = (q.msg || q).mimetype || ''
  if (!/image\/(jpe?g|png|webp)/.test(mime)) throw 'Balas gambar dengan perintah .ocr'
  const buffer = await q.download()
  const form = new FormData()
  form.append('file', new Blob([buffer]), 'ocr.png')
  const data = await lixeyApi('/api/tools/ocr', form, { method: 'POST' })
  const result = unwrap(data)
  const text = typeof result === 'string' ? result : (result?.text || result?.parsed || result?.result || JSON.stringify(result))
  if (!text) throw 'OCR tidak menemukan teks.'
  await m.reply(String(text))
}

handler.help = ['ocr', 'totext']
handler.tags = ['tools']
handler.command = /^(ocr|totext)$/i
handler.limit = 10
export default handler
