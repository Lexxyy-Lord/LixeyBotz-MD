import { lixeyBuffer } from '../../lib/lixeyApi.js'

let handler = async (m, { conn, text, usedPrefix, command }) => {
  if (!text) throw `Contoh:\n${usedPrefix + command} ...`
  await m.reply(global.wait)
  const params = { text, style: 'neonglitch' }
  const { buffer } = await lixeyBuffer('/api/canvas/efek-teks', params)
  await conn.sendMessage(m.chat, { image: buffer, caption: `_${global.wm}_` }, { quoted: m })
}

handler.help = ["bratgojo <teks>"]
handler.tags = ['maker']
handler.command = /^(bratgojo)$/i
handler.limit = 5
export default handler
