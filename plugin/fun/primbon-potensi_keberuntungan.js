import { lixeyApi, sendLixeyResult } from '../../lib/lixeyApi.js'

let handler = async (m, { conn, text, usedPrefix, command }) => {
  if (!text || !text.includes('|')) throw `Contoh:\n${usedPrefix + command} Budi Santoso|01-01-2000`
  const [nama, tanggal] = text.split('|').map(s => s.trim())
  await m.reply(global.wait)
  const data = await lixeyApi('/api/fun/primbon-potensi', { nama, tanggal })
  await sendLixeyResult(conn, m, data, 'Potensi Keberuntungan')
}
handler.help = ['potensikeberuntungan <nama>|<tanggal>']
handler.tags = ['fun']
handler.command = /^(potensikeberuntungan)$/i
handler.limit = 5
export default handler
