import { lixeyBuffer } from '../../lib/lixeyApi.js'
let handler = async (m, { conn, text, usedPrefix, command }) => {
  if (!text) throw `Contoh:\n${usedPrefix + command} halo selamat pagi`
  await m.reply(global.wait)
  const { buffer } = await lixeyBuffer('/api/converter/edge-tts', { text, voice: 'id-ID-ArdiNeural' }, { method: 'POST' })
  await conn.sendMessage(m.chat, { audio: buffer, mimetype: 'audio/mpeg', ptt: false }, { quoted: m })
}
handler.help = ['tts <teks>', 'tomp3txt <teks>']
handler.tags = ['tools']
handler.command = /^(tts|texttosound|tomp3txt)$/i
handler.limit = 10
export default handler
