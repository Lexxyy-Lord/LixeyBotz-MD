import { lixeyApi, lixeyBuffer, sendLixeyResult } from '../../lib/lixeyApi.js'

let handler = async (m, { conn, text, usedPrefix, command }) => {
  try {
  const input = (text || '').trim() || (m.quoted && (m.quoted.text || m.quoted.caption) || '')
  if (true && !input) throw `Contoh:\n${usedPrefix + command} example.com`
  const params = {}
  if (input) params['domain'] = input

  await m.reply(global.wait)
  const data = await lixeyApi('/api/tools/subdomain-finder', params, { method: 'GET' })
  await sendLixeyResult(conn, m, data, 'Subdomain Finder')
  } catch (e) {
    throw e?.message || e
  }
}

handler.help = ['subdomainfinder', 'subfinder']
handler.tags = ['tools']
handler.command = ['subdomainfinder', 'subfinder']
handler.limit = 5

export default handler
