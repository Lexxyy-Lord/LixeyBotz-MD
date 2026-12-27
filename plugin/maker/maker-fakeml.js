import { lixeyBuffer } from '../../lib/lixeyApi.js'
let handler = async (m, { conn, text, usedPrefix, command }) => {
  if (!text) throw `Contoh:\n${usedPrefix + command} Felix|7`
  const [name, globalNo] = text.split('|').map(s => (s || '').trim())
  let photo = 'https://picsum.photos/300'
  try { const pp = await conn.profilePictureUrl(m.sender, 'image'); if (typeof pp === 'string' && pp.startsWith('http')) photo = pp } catch {}
  await m.reply(global.wait)
  let buffer
  try {
    ;({ buffer } = await lixeyBuffer('/api/canvas/global-ml', { photo, name: name || 'Player', globalNo: globalNo || '1' }))
  } catch {
    ;({ buffer } = await lixeyBuffer('/api/canvas/global-ml', { photo: 'https://picsum.photos/300', name: name || 'Player', globalNo: globalNo || '1' }))
  }
  await conn.sendMessage(m.chat, { image: buffer, caption: `_${global.wm}_` }, { quoted: m })
}
handler.help = ['fakeml <nama>|<nomor>']
handler.tags = ['maker']
handler.command = /^(fakeml)$/i
handler.limit = 5
export default handler
