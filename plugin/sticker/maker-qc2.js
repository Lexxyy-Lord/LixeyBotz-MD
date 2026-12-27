import { lixeyBuffer } from '../../lib/lixeyApi.js'
let handler = async (m, { conn, text, usedPrefix, command }) => {
  const pesan = text || m.quoted?.text || m.quoted?.caption || ''
  if (!pesan) throw `Contoh: ${usedPrefix + command} lagi mumet!`
  const who = m.quoted ? m.quoted.sender : m.sender
  let username = 'User'
  try { username = await conn.getName(who) || 'User' } catch {}
  let avatar = ''
  try { avatar = await conn.profilePictureUrl(who, 'image') } catch {}
  await m.reply(global.wait)
  const { buffer } = await lixeyBuffer('/api/canvas/quotly', { text: pesan, name: username, avatar })
  await conn.sendMessage(m.chat, { image: buffer, caption: `_${global.wm}_` }, { quoted: m })
}
handler.help = ['qc2 <teks>']
handler.tags = ['sticker']
handler.command = /^(qc2)$/i
handler.limit = 5
export default handler
