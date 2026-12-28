// Media kiriman/balasan user otomatis diupload jadi URL buat parameter API.
import uploadImage from './uploadImage.js'
export async function mediaUrlOtomatis(m) {
  if (m._mediaUrl) return m._mediaUrl
  const src = m.quoted?.mimetype || m.quoted?.msg?.mimetype ? m.quoted : m
  const mime = src?.msg?.mimetype || src?.mimetype || ''
  if (!mime || typeof src.download !== 'function') return null
  const buffer = await src.download()
  if (!buffer?.length) return null
  m._mediaBuffer = buffer; m._mediaMime = mime
  m._mediaUrl = await uploadImage(buffer)
  return m._mediaUrl
}
