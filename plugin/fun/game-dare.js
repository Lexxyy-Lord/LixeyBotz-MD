import { lixeyApi, lixeyBuffer, sendLixeyResult } from '../../lib/lixeyApi.js'

let handler = async (m, { conn, text, usedPrefix, command }) => {
  try {
  const params = {}

  await m.reply(global.wait)
  const data = await lixeyApi('/api/fun/dare', params, { method: 'GET' })
  await sendLixeyResult(conn, m, data, 'Dare')
  } catch (e) {
    throw e?.message || e
  }
}

handler.help = ['dare']
handler.tags = ['fun']
handler.command = /^(dare|berani|tantangan)$/
handler.limit = 5

export default handler
