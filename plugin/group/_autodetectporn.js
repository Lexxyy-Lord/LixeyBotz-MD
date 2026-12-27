import { lixeyApi, unwrap } from '../../lib/lixeyApi.js'
import { isPremiumUser } from '../../lib/premium.js'
import uploadImage from '../../lib/uploadImage.js'
let handler = m => m
handler.all = async function (m) {
  const chat = global.db.data.chats[m.chat]
  if (!chat?.antinsfw && !global.antiporn) return
  const sender = global.db.data.users[m.sender]
  if (!isPremiumUser(m.sender, sender)) return
  const mime = (m.msg || m).mimetype || ''
  if (!/image/.test(mime) || /webp/.test(mime)) return
  try {
    const url = await uploadImage(await m.download())
    const data = await lixeyApi('/api/nsfw/nsfwcheck', { image: url })
    const result = unwrap(data) || {}
    if (result.nsfw) {
      await this.sendMessage(m.chat, { delete: m.key })
      await this.reply(m.chat, 'Gambar NSFW dihapus.', m)
    }
  } catch {}
}
export default handler
