import { lixeyApi, sendLixeyResult } from '../../lib/lixeyApi.js'

let handler = async (m, { conn }) => {
  const data = await lixeyApi('/api/user/pricing', {})
  await sendLixeyResult(conn, m, data, 'PAKET LIXEY')
}
handler.help = ['pricing']
handler.tags = ['user']
handler.command = /^pricing$/i
handler.rowner = true
export default handler
