import { lixeyApi, pickFirstUrl } from '../../lib/lixeyApi.js'
import uploadImage from '../../lib/uploadImage.js'

let handler = async (m, { conn, text, usedPrefix, command }) => {
  const q = m.quoted ? m.quoted : m
  const mime = (q.msg || q).mimetype || ''
  if (!/image\/(jpe?g|png|webp)/.test(mime)) throw `Balas gambar dengan perintah\n\n${usedPrefix + command} <teks atas>|<teks bawah>`
  const [top, bottom] = (text || '').split('|')
  const url = await uploadImage(await q.download())
  const data = await lixeyApi('/api/sticker/memegen', { url, top: (top || '_').trim(), bottom: (bottom || '_').trim() })
  const meme = pickFirstUrl(data) || data?.result?.url || data?.url
  if (!meme) throw 'API tidak mengembalikan stiker meme.'
  await conn.sendImageAsSticker(m.chat, meme, m, {
    packname: global.packname || '',
    author: global.author || '',
  })
}

handler.help = ['stickermeme <teks>|<teks>']
handler.tags = ['sticker']
handler.command = /^(s(tic?ker)?me(me)?)$/i
handler.limit = 5
export default handler
