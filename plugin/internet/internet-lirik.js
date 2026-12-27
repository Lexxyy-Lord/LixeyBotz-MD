import { lixeyApi, lixeyBuffer, sendLixeyResult } from '../../lib/lixeyApi.js'

let handler = async (m, { conn, text, usedPrefix, command }) => {
  try {
  const input = (text || '').trim() || (m.quoted && (m.quoted.text || m.quoted.caption) || '')
  if (true && !input) throw `Contoh:\n${usedPrefix + command} hello from the other side`
  const params = {}
  if (input) params['query'] = input

  await m.reply(global.wait)
  const data = await lixeyApi('/api/tools/lirik', params, { method: 'GET' })
  await sendLixeyResult(conn, m, data, 'Search Liriks')
  } catch (e) {
    throw e?.message || e
  }
}

handler.help = ['lirik']
handler.tags = ['internet']
handler.command = /^(lirik|lyrics|lyric)$/


handler.limit = 5
export default handler
