import { lixeyApi, sendLixeyResult } from '../../lib/lixeyApi.js'

let handler = async (m, { conn, text, usedPrefix, command }) => {
  if (!text) throw `Contoh: ${usedPrefix + command} ORD-XXXXXXXXXX`
  const data = await lixeyApi('/api/user/order-status', { id: text.trim() })
  await sendLixeyResult(conn, m, data, 'STATUS ORDER')
}
handler.help = ['orderstatus <id>']
handler.tags = ['user']
handler.command = /^(orderstatus|order-status)$/i
handler.rowner = true
export default handler
