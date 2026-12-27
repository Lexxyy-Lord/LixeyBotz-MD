import { lixeyApi, sendLixeyResult } from '../../lib/lixeyApi.js'

let handler = async (m, { conn, text, usedPrefix, command }) => {
  try {
    const input = (text || '').trim() || (m.quoted && (m.quoted.text || m.quoted.caption) || '')
    if (!input) throw `Contoh:\n${usedPrefix + command} ...`
    const params = {}
    if (input) params['url'] = input
    await m.reply(global.wait)
    const data = await lixeyApi('/api/tools/unshort', params, { method: 'GET' })
    await sendLixeyResult(conn, m, data, 'Unshort')
  } catch (e) {
    throw e?.message || e
  }
}

handler.help = ['checkredirect <url>']
handler.tags = ['tools']
handler.command = /^(checkredirect|unshort)$/i
handler.limit = 5
export default handler
