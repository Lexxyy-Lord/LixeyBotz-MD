import { lixeyApi, sendLixeyResult } from '../../lib/lixeyApi.js'

let handler = async (m, { conn, text, usedPrefix, command }) => {
  if (!text) throw `Contoh: ${usedPrefix + command} p5`
  const data = await lixeyApi('/api/user/order', { planId: text.trim(), mode: 'plan' }, { method: 'POST' })
  await sendLixeyResult(conn, m, data, 'ORDER LIXEY')
}
handler.help = ['order <planId>']
handler.tags = ['user']
handler.command = /^order$/i
handler.rowner = true
export default handler
