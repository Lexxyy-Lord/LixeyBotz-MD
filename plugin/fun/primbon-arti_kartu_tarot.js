import { lixeyApi, lixeyBuffer, sendLixeyResult } from '../../lib/lixeyApi.js'

let handler = async (m, { conn, text, usedPrefix, command }) => {
  try {
  const input = (text || '').trim() || (m.quoted && (m.quoted.text || m.quoted.caption) || '')
  if (true && !input) throw `Contoh:\n${usedPrefix + command} Felix`
  const params = {}
  if (input) params['username'] = input

  await m.reply(global.wait)
  const data = await lixeyApi('/api/fun/tarot', params, { method: 'GET' })
  await sendLixeyResult(conn, m, data, 'Ramalan Tarot')
  } catch (e) {
    throw e?.message || e
  }
}

handler.help = ['artitarot']
handler.tags = ['fun']
handler.command = /^(artitarot)$/
handler.group = true

handler.limit = 5
export default handler
