import { lixeyApi, lixeyBuffer, sendLixeyResult } from '../../lib/lixeyApi.js'

let handler = async (m, { conn, text, usedPrefix, command }) => {
  try {
  const input = (text || '').trim() || (m.quoted && (m.quoted.text || m.quoted.caption) || '')
  if (true && !input) throw `Contoh:\n${usedPrefix + command} indonesia`
  const params = {}
  if (input) params['q'] = input

  await m.reply(global.wait)
  const data = await lixeyApi('/api/search/bing', params, { method: 'GET' })
  await sendLixeyResult(conn, m, data, 'Bing Search')
  } catch (e) {
    throw e?.message || e
  }
}

handler.help = ['google']
handler.tags = ['internet']
handler.command = /^google$/
handler.limit = 5

export default handler
