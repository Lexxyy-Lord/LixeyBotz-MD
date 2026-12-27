import { lixeyApi, lixeyBuffer, sendLixeyResult } from '../../lib/lixeyApi.js'

let handler = async (m, { conn, text, usedPrefix, command }) => {
  try {
  const input = (text || '').trim() || (m.quoted && (m.quoted.text || m.quoted.caption) || '')
  if (true && !input) throw `Contoh:\n${usedPrefix + command} halo`
  const params = {}
  if (input) params['query'] = input

  await m.reply(global.wait)
  const data = await lixeyApi('/api/nsfw/xnxxsearch', params, { method: 'GET' })
  await sendLixeyResult(conn, m, data, 'XNXX Search')
  } catch (e) {
    throw e?.message || e
  }
}

handler.help = ['xnxxsearchold <query>']
handler.tags = ['nsfw', 'premium']
handler.command = /^(xnxxsearchold)$/i
handler.private = true
handler.limit = 25


handler.premium = true
export default handler
