import { lixeyBuffer } from '../../lib/lixeyApi.js'

let handler = async (m, { conn, text, usedPrefix, command }) => {
  if (!text) throw `Teksnya mana?\nContoh: ${usedPrefix + command} https://api.lixey.app`
  const { buffer } = await lixeyBuffer('/api/tools/qrcode', { text: text.slice(0, 2048) })
  await conn.sendMessage(m.chat, { image: buffer, caption: `_${global.wm}_` }, { quoted: m })
}

handler.help = ['qr <teks>', 'qrcode <teks>']
handler.tags = ['tools']
handler.command = /^qr(code)?$/i
handler.limit = 5
export default handler
