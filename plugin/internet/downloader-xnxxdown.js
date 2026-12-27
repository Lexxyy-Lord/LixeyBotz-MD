import { lixeyApi, lixeyBuffer, sendLixeyResult } from '../../lib/lixeyApi.js'

let handler = async (m, { conn, text, usedPrefix, command }) => {
  try {
  const input = (text || '').trim() || (m.quoted && (m.quoted.text || m.quoted.caption) || '')
  if (true && !input) throw `Contoh:\n${usedPrefix + command} https://example.com`
  const params = {}
  if (input) params['url'] = input

  await m.reply(global.wait)
  const data = await lixeyApi('/api/nsfw/xnxxdl', params, { method: 'GET' })
  await sendLixeyResult(conn, m, data, 'XNXX Downloader')
  } catch (e) {
    throw e?.message || e
  }
}

handler.help = ['xnxxdownold <url>']
handler.tags = ['nsfw', 'premium']
handler.command = /^(xnxxdownold)$/i
handler.private = true
handler.limit = 25


handler.premium = true
export default handler
