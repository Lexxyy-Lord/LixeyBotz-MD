import { lixeyApi, lixeyBuffer, sendLixeyResult } from '../../lib/lixeyApi.js'

let handler = async (m, { conn, text, usedPrefix, command }) => {
  try {
  const input = (text || '').trim() || (m.quoted && (m.quoted.text || m.quoted.caption) || '')
  if (true && !input) throw `Contoh:\n${usedPrefix + command} 30`
  const params = {}
  if (input) params['limit'] = input

  await m.reply(global.wait)
  const data = await lixeyApi('/api/info/cnn-home', params, { method: 'GET' })
  await sendLixeyResult(conn, m, data, 'CNN Indonesia Home')
  } catch (e) {
    throw e?.message || e
  }
}

handler.help = ['cnn']
handler.tags = ['news']
handler.command = /^(cnn)$/
handler.group = true

handler.limit = 5
export default handler
