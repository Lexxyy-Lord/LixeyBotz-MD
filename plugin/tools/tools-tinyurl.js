import { lixeyApi, lixeyBuffer, sendLixeyResult } from '../../lib/lixeyApi.js'

let handler = async (m, { conn, text, usedPrefix, command }) => {
  try {
  const input = (text || '').trim() || (m.quoted && (m.quoted.text || m.quoted.caption) || '')
  if (true && !input) throw `Contoh:\n${usedPrefix + command} https://example.com`
  const params = {}
  if (input) params['url'] = input

  await m.reply(global.wait)
  const data = await lixeyApi('/api/tools/shorturl', params, { method: 'GET' })
  await sendLixeyResult(conn, m, data, 'Short URL')
  } catch (e) {
    throw e?.message || e
  }
}

handler.help = ['tinyurl']
handler.tags = ['shortlink']
handler.command = /^tinyurl$/


handler.limit = 5
export default handler
