import { lixeyApi, lixeyBuffer, sendLixeyResult } from '../../lib/lixeyApi.js'

let handler = async (m, { conn, text, usedPrefix, command }) => {
  try {
  const input = (text || '').trim() || (m.quoted && (m.quoted.text || m.quoted.caption) || '')
  if (true && !input) throw `Contoh:\n${usedPrefix + command} Tempel kode kamu di sini...`
  const params = {}
  if (input) params['code'] = input

  await m.reply(global.wait)
  const data = await lixeyApi('/api/tools/carbon', params, { method: 'POST' })
  await sendLixeyResult(conn, m, data, 'Carbon Code Image')
  } catch (e) {
    throw e?.message || e
  }
}

handler.help = ['carbon']
handler.tags = ['maker']
handler.command = /^(carbon|carbonara)$/
handler.limit = 10

export default handler
