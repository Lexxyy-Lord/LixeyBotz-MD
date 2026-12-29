import { UPLOAD_CHOICES } from '../../lib/uploadAll.js'
let handler = async (m) => {
  let q = m.quoted ? m.quoted : m
  let mime = (q.msg || q).mimetype || ''
  if (!mime) throw 'Kirim atau balas media dengan .tourl'
  let media = await q.download()
  if (media.length > 50 * 1024 * 1024) throw 'Ukuran media tidak boleh melebihi 50MB'
  global.tourlPending = global.tourlPending || {}
  global.tourlPending[m.chat + '|' + m.sender] = { media, size: media.length, at: Date.now() }
  let list = UPLOAD_CHOICES.map(([name, expired], i) => `${i + 1}. ${name} (${expired})`).join('\n')
  m.reply(`Pilih tempat upload, balas angka 1-6:\n\n${list}`)
}
handler.help = ['tourl <reply media>']
handler.tags = ['sticker']
handler.command = /^(upload|tourl)$/i
export default handler
