import { lixeyApi, lixeyBuffer, sendLixeyResult } from '../../lib/lixeyApi.js'

let handler = async (m, { conn, text, usedPrefix, command }) => {
  try {
  const input = (text || '').trim() || (m.quoted && (m.quoted.text || m.quoted.caption) || '')
  if (true && !input) throw `Contoh:\n${usedPrefix + command} contoh`
  const params = {}
  if (input) params['level'] = input

  await m.reply(global.wait)
  const data = await lixeyApi('/api/games/math', params, { method: 'GET' })
  await sendLixeyResult(conn, m, data, 'Math Game')
  } catch (e) {
    throw e?.message || e
  }
}

handler.help = ['math <mode>']
handler.tags = ['game']
handler.command = /^math$/i


handler.limit = 5
export default handler
