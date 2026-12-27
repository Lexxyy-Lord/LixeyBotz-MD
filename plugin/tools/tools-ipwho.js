import { lixeyApi, sendLixeyResult } from '../../lib/lixeyApi.js'

let handler = async (m, { conn, text, usedPrefix, command }) => {
  if (!text) throw `Contoh: ${usedPrefix + command} 8.8.8.8`
  const data = await lixeyApi('/api/tools/ipwho', { ip: text.trim() })
  await sendLixeyResult(conn, m, data, 'IP Lookup')
}

handler.help = ['ip <alamat>', 'ipwho <alamat>']
handler.tags = ['tools']
handler.command = /^(ip|ipwho)$/i
handler.limit = 5
export default handler
