import { lixeyApi, lixeyBuffer, sendLixeyResult } from '../../lib/lixeyApi.js'

let handler = async (m, { conn, text, usedPrefix, command }) => {
  try {
  const input = (text || '').trim() || (m.quoted && (m.quoted.text || m.quoted.caption) || '')
  if (true && !input) throw `Contoh:\n${usedPrefix + command} halo`
  const params = {}
  if (input) params['q'] = input

  await m.reply(global.wait)
  const data = await lixeyApi('/api/search/wikipedia', params, { method: 'GET' })
  await sendLixeyResult(conn, m, data, 'Wikipedia')
  } catch (e) {
    throw e?.message || e
  }
}

handler.help = ['wikipedia <pencarian>']
handler.tags = ['internet', 'search']
handler.command = /^(wiki|wikipedia)$/
handler.limit = 5

export default handler
