import { lixeyApi, collectUrls } from '../../lib/lixeyApi.js'
import { isPremiumUser } from '../../lib/premium.js'
import uploadImage from '../../lib/uploadImage.js'
let handler = m => m
handler.all = async function (m) {
  const chat = global.db.data.chats[m.chat]
  const user = global.db.data.users[m.sender]
  if (!(chat && chat.autohd && !chat.isBanned && !user.banned && !m.isZapo)) return
  if (!isPremiumUser(m.sender, user)) return
  const mime = (m.msg || m).mimetype || m.mediaType || ''
  if (!/^image/.test(mime) || /webp/.test(mime)) return
  try {
    const url = await uploadImage(await m.download())
    const data = await lixeyApi('/api/tools/hd-gambar', { url })
    const found = collectUrls(data)
    const out = found.images[0] || found.others[0]
    if (out) await this.sendFile(m.chat, out, 'hd.jpg', 'Auto HD berhasil', m)
  } catch (e) {
    console.error('Auto HD:', e?.message || e)
  }
}
export default handler
