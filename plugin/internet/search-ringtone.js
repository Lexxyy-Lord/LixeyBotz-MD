import { lixeyApi, lixeyBuffer, sendLixeyResult } from '../../lib/lixeyApi.js'

let handler = async (m, { conn, text, usedPrefix, command }) => {
  try {
  const input = (text || '').trim() || (m.quoted && (m.quoted.text || m.quoted.caption) || '')
  if (true && !input) throw `Contoh:\n${usedPrefix + command} vine boom`
  const params = {}
  if (input) params['q'] = input

  await m.reply(global.wait)
  const data = await lixeyApi('/api/music/myinstants', params, { method: 'GET' })
  await sendLixeyResult(conn, m, data, 'MyInstants Search')
  } catch (e) {
    throw e?.message || e
  }
}

handler.help = ['ringtone']
handler.tags = ['internet']
handler.command = /^(ringtone)$/
handler.limit = 10

export default handler
