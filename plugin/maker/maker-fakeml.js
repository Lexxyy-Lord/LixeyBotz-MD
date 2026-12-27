import { lixeyBuffer } from '../../lib/lixeyApi.js'
import uploadImage from '../../lib/uploadImage.js'
let handler = async (m, { conn, text, usedPrefix, command }) => {
  if (!text) throw `Contoh:\n${usedPrefix + command} Lixey|7`
  const [name, globalNo] = text.split('|').map(s => (s || '').trim())
  let photo = 'https://picsum.photos/300'
  try { photo = await conn.profilePictureUrl(m.sender, 'image') } catch {}
  await m.reply(global.wait)
  const { buffer } = await lixeyBuffer('/api/canvas/global-ml', { photo, name: name || 'Player', globalNo: globalNo || '1' })
  await conn.sendMessage(m.chat, { image: buffer, caption: `_${global.wm}_` }, { quoted: m })
}
handler.help = ['fakeml <nama>|<nomor>']
handler.tags = ['maker']
handler.command = /^(fakeml)$/i
handler.limit = 5
export default handler
