import { lixeyApi, unwrap } from '../../lib/lixeyApi.js'

let handler = async (m, { usedPrefix, command }) => {
  const q = m.quoted ? m.quoted : m
  const mime = (q.msg || q).mimetype || ''
  if (!/image/.test(mime)) throw `Balas gambar QR.\nContoh: ${usedPrefix + command}`
  const buffer = await q.download()
  const form = new FormData()
  form.append('file', new Blob([buffer]), 'qr.png')
  const data = await lixeyApi('/api/tools/qr-decode', form, { method: 'POST' })
  const result = unwrap(data)
  const teks = typeof result === 'string' ? result : (result?.text || result?.data || result?.result || JSON.stringify(result))
  await m.reply(String(teks))
}
handler.help = ['readqr', 'decodeqr']
handler.tags = ['tools']
handler.command = /^(readqr|decodeqr|qrdecode)$/i
handler.limit = 10
export default handler
