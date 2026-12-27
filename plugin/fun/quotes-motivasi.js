import { lixeyApi, lixeyBuffer, sendLixeyResult } from '../../lib/lixeyApi.js'

let handler = async (m, { conn, text, usedPrefix, command }) => {
  try {
  const params = {}

  await m.reply(global.wait)
  const data = await lixeyApi('/api/fun/quote', params, { method: 'GET' })
  await sendLixeyResult(conn, m, data, 'Quote Fun')
  } catch (e) {
    throw e?.message || e
  }
}

handler.help = ['motivasi']
handler.tags = ['quotes']
handler.command = /^(motivasi)$/


handler.limit = 5
export default handler
