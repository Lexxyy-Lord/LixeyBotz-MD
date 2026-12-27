import { lixeyBuffer } from '../../lib/lixeyApi.js'
import { sticker5 } from '../../lib/sticker.js'

let handler = async (m, { conn, text, usedPrefix, command }) => {
  if (!text) throw `Contoh:\n${usedPrefix + command} halo`
  await m.reply(global.wait)
  const type = /video|gif/i.test(command) ? 'gif' : 'image'
  const file = await lixeyBuffer('/api/sticker/brat', { text, type })
  try {
    const stiker = await sticker5(file.buffer, null, global.packname, global.author)
    await conn.sendFile(m.chat, stiker, 'brat.webp', '', m)
  } catch {
    await conn.sendMessage(m.chat, { image: file.buffer, caption: `_${global.wm}_` }, { quoted: m })
  }
}

handler.help = ['attp <teks>', 'ttp <teks>', 'brat <teks>', 'bratvideo <teks>']
handler.tags = ['sticker']
handler.command = /^(attp|ttp|brat|bratvideo)$/i
handler.limit = 5
export default handler
