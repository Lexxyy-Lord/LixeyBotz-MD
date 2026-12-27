import { lixeyBuffer } from '../../lib/lixeyApi.js'
let handler = async (m, { conn, text, usedPrefix, command }) => {
  const pesan = text || (m.quoted && (m.quoted.text || m.quoted.caption)) || ''
  if (!pesan) throw `Contoh:\n${usedPrefix + command} halo`
  let avatar = ''
  try { avatar = await conn.profilePictureUrl(m.sender, 'image') } catch {}
  await m.reply(global.wait)
  const { buffer } = await lixeyBuffer('/api/canvas/quotly', { text: pesan, name: m.name || 'User', avatar })
  await conn.sendMessage(m.chat, { image: buffer, caption: `_${global.wm}_` }, { quoted: m })
}
handler.help = ['faketele <teks>', 'quotly <teks>']
handler.tags = ['maker']
handler.command = /^(faketele|quotly)$/i
handler.limit = 5
export default handler
