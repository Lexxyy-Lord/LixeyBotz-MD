import { lixeyApi, lixeyBuffer, sendLixeyResult } from '../../lib/lixeyApi.js'

let handler = async (m, { conn, text, usedPrefix, command }) => {
  try {
  const input = (text || '').trim() || (m.quoted && (m.quoted.text || m.quoted.caption) || '')
  if (true && !input) throw `Contoh:\n${usedPrefix + command} terbaru`
  const params = {}
  if (input) params['type'] = input

  await m.reply(global.wait)
  const data = await lixeyApi('/api/info/bmkg-gempa', params, { method: 'GET' })
  await sendLixeyResult(conn, m, data, 'BMKG Gempa')
  } catch (e) {
    throw e?.message || e
  }
}

handler.help = ['infogempa', 'gempa']
handler.tags = ['info']
handler.command = handler.help = ['infogempa', 'gempa']
handler.limit = 5

export default handler
