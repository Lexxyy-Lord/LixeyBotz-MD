import { lixeyApi, lixeyBuffer, sendLixeyResult } from '../../lib/lixeyApi.js'

let handler = async (m, { conn, text, usedPrefix, command }) => {
  try {
  const input = (text || '').trim() || (m.quoted && (m.quoted.text || m.quoted.caption) || '')
  if (true && !input) throw `Contoh:\n${usedPrefix + command} instagram`
  const params = {}
  if (input) params['username'] = input

  await m.reply(global.wait)
  const data = await lixeyApi('/api/search/stalker-ig-profile', params, { method: 'GET' })
  await sendLixeyResult(conn, m, data, 'Instagram Profile Stalker')
  } catch (e) {
    throw e?.message || e
  }
}

handler.help = ['igstalk <username>']
handler.tags = ['stalk']
handler.command = /^(igstalk)$/
handler.limit = 5

export default handler
