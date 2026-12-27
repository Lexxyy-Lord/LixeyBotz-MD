import { lixeyApi, lixeyBuffer, sendLixeyResult } from '../../lib/lixeyApi.js'

let handler = async (m, { conn, text, usedPrefix, command }) => {
  try {
  const input = (text || '').trim() || (m.quoted && (m.quoted.text || m.quoted.caption) || '')
  if (true && !input) throw `Contoh:\n${usedPrefix + command} contoh`
  const params = {}
  if (input) params['domain'] = input

  await m.reply(global.wait)
  const data = await lixeyApi('/api/tools/whois', params, { method: 'GET' })
  await sendLixeyResult(conn, m, data, 'Whois Domain')
  } catch (e) {
    throw e?.message || e
  }
}

handler.help = ['whois', 'whoislookup']
handler.tags = ['tools']
handler.command = ['whois', 'whoislookup']
handler.limit = 5

export default handler
