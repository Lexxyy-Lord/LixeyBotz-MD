import { lixeyApi, sendLixeyResult } from '../../lib/lixeyApi.js'
let handler = async (m, { conn }) => {
  await m.reply(global.wait)
  const data = await lixeyApi('/api/fun/joke', {}, { method: 'GET' })
  await sendLixeyResult(conn, m, data, 'Joke')
}
handler.help = ['darkjoke']
handler.tags = ['fun']
handler.command = /^(darkjoke|darkjokes)$/i
handler.limit = 10
export default handler
