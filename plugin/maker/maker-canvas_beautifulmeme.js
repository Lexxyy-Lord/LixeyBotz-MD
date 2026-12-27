import { lixeyBuffer } from '../../lib/lixeyApi.js'
let handler = async (m, { conn, text, usedPrefix, command }) => {
  if (!text) throw `Contoh:\n${usedPrefix + command} atas|bawah`
  const [top, bottom] = text.split('|').map(s => (s || '').trim())
  await m.reply(global.wait)
  const { buffer } = await lixeyBuffer('/api/canvas/memegen', { top: top || text, bottom: bottom || '' })
  await conn.sendMessage(m.chat, { image: buffer, caption: `_${global.wm}_` }, { quoted: m })
}
handler.help = ['beautifulmeme <atas|bawah>']
handler.tags = ['maker']
handler.command = /^(beautifulmeme)$/i
handler.limit = 5
export default handler
