import { lixeyApi, sendLixeyResult } from '../../lib/lixeyApi.js'

let handler = async (m, { conn, text, usedPrefix, command }) => {
  if (!text || text.split('|').length < 4) throw `Contoh:\n${usedPrefix + command} Budi|01-01-2000|Ani|02-02-2001`
  const [nama1, tanggal1, nama2, tanggal2] = text.split('|').map(s => s.trim())
  await m.reply(global.wait)
  const data = await lixeyApi('/api/fun/primbon-cinta', { nama1, tanggal1, nama2, tanggal2 })
  await sendLixeyResult(conn, m, data, 'Primbon Cinta')
}
handler.help = ['ramalancinta <nama1>|<tgl1>|<nama2>|<tgl2>']
handler.tags = ['fun']
handler.command = /^(ramalancinta)$/i
handler.limit = 5
export default handler
