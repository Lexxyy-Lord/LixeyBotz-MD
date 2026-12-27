import { lixeyApi, lixeyBuffer, sendLixeyResult } from '../../lib/lixeyApi.js'

let handler = async (m, { conn, text, usedPrefix, command }) => {
  try {
  const input = (text || '').trim() || (m.quoted && (m.quoted.text || m.quoted.caption) || '')
  if (true && !input) throw `Contoh:\n${usedPrefix + command} halo`
  const params = {}
  if (input) params['query'] = input

  await m.reply(global.wait)
  const data = await lixeyApi('/api/downloader/pinsearch', params, { method: 'GET' })
  await sendLixeyResult(conn, m, data, 'Pinsearch')
  } catch (e) {
    throw e?.message || e
  }
}

handler.help = ['pinterest <keyword>']
handler.tags = ['internet', 'downloader']
handler.command = /^(pinterest|pin)$/


handler.limit = 10
export default handler
