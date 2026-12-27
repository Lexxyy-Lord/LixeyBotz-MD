import { lixeyApi, lixeyBuffer, sendLixeyResult } from '../../lib/lixeyApi.js'

let handler = async (m, { conn, text, usedPrefix, command }) => {
  try {
  const input = (text || '').trim() || (m.quoted && (m.quoted.text || m.quoted.caption) || '')
  if (true && !input) throw `Contoh:\n${usedPrefix + command} halo`
  const params = {}
  if (input) params['query'] = input

  await m.reply(global.wait)
  const data = await lixeyApi('/api/downloader/ytsearch', params, { method: 'GET' })
  await sendLixeyResult(conn, m, data, 'YouTube Search')
  } catch (e) {
    throw e?.message || e
  }
}

handler.help = ['yts <pencarian>', 'ytsearch <pencarian>']
handler.tags = ['tools', 'internet', 'downloader']
handler.command = /^yts(earch)?$/
handler.limit = 10

export default handler
