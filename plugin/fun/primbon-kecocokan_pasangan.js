import { lixeyApi, sendLixeyResult } from '../../lib/lixeyApi.js'

let handler = async (m, { conn, text, usedPrefix, command }) => {
  if (!text || !text.includes('|')) throw `Contoh:\n${usedPrefix + command} Budi|Ani`
  const [nama1, nama2] = text.split('|').map(s => s.trim())
  await m.reply(global.wait)
  const data = await lixeyApi('/api/fun/primbon-cocok-pasangan', { nama1, nama2 })
  await sendLixeyResult(conn, m, data, 'Kecocokan Pasangan')
}
handler.help = ['kecocokanpasangan <nama1>|<nama2>']
handler.tags = ['fun']
handler.command = /^(kecocokanpasangan)$/i
handler.limit = 5
export default handler
