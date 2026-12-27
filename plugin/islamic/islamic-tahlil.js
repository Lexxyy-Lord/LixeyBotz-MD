import { lixeyApi, lixeyBuffer, sendLixeyResult } from '../../lib/lixeyApi.js'

let handler = async (m, { conn, text, usedPrefix, command }) => {
  try {
  const params = {}

  await m.reply(global.wait)
  const data = await lixeyApi('/api/islamic/tahlil', params, { method: 'GET' })
  await sendLixeyResult(conn, m, data, 'Bacaan Tahlil')
  } catch (e) {
    throw e?.message || e
  }
}

handler.help = ['tahlil']
handler.tags = ['islamic']
handler.command = /^(tahlil)$/
handler.group = true

handler.limit = 5
export default handler
