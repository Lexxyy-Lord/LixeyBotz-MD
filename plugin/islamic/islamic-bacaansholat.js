import { lixeyApi, lixeyBuffer, sendLixeyResult } from '../../lib/lixeyApi.js'

let handler = async (m, { conn, text, usedPrefix, command }) => {
  try {
  const params = {}

  await m.reply(global.wait)
  const data = await lixeyApi('/api/islamic/wirid', params, { method: 'GET' })
  await sendLixeyResult(conn, m, data, 'Wirid Setelah Sholat')
  } catch (e) {
    throw e?.message || e
  }
}

handler.help = ['bacaanshalat']
handler.tags = ['islamic']
handler.command = /^(bacaanshalat)$/
handler.group = true

handler.limit = 5
export default handler
