import { lixeyApi, sendLixeyResult } from '../../lib/lixeyApi.js'

let handler = async (m, { conn, text, usedPrefix, command }) => {
  if (!text || !text.includes('|')) throw `Contoh:\n${usedPrefix + command} Budi Santoso|01-01-2000`
  const [nama, tanggal] = text.split('|').map(s => s.trim())
  await m.reply(global.wait)
  const data = await lixeyApi('/api/fun/primbon-karakter', { nama, tanggal })
  await sendLixeyResult(conn, m, data, 'Sifat Karakter')
}
handler.help = ['sifatkarakter <nama>|<tanggal>']
handler.tags = ['fun']
handler.command = /^(sifatkarakter)$/i
handler.limit = 5
export default handler
