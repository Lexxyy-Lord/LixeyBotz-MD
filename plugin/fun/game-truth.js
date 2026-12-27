import { lixeyApi, lixeyBuffer, sendLixeyResult } from '../../lib/lixeyApi.js'

let handler = async (m, { conn, text, usedPrefix, command }) => {
  try {
  const params = {}

  await m.reply(global.wait)
  const data = await lixeyApi('/api/fun/truth', params, { method: 'GET' })
  await sendLixeyResult(conn, m, data, 'Truth')
  } catch (e) {
    throw e?.message || e
  }
}

handler.help = ['truth']
handler.tags = ['fun']
handler.command = /^(truth|kebenaran|kejujuran)$/
handler.limit = 5

export default handler
