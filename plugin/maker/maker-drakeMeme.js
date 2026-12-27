import { lixeyBuffer } from '../../lib/lixeyApi.js'

let handler = async (m, { conn, text, usedPrefix, command }) => {
  if (!text) throw `Contoh:\n${usedPrefix + command} ...`
  await m.reply(global.wait)
  const params = { template: 'drake', text0: (text.split('|')[0]||'').trim(), text1: (text.split('|')[1]||'').trim() }
  const { buffer } = await lixeyBuffer('/api/canvas/imgflip-meme', params)
  await conn.sendMessage(m.chat, { image: buffer, caption: `_${global.wm}_` }, { quoted: m })
}

handler.help = ['drakememe <teks1|teks2>']
handler.tags = ['maker']
handler.command = /^(drakememe)$/i
handler.limit = 5
export default handler
