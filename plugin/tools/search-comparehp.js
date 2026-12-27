import { lixeyApi, sendLixeyResult } from '../../lib/lixeyApi.js'

let handler = async (m, { conn, text, usedPrefix, command }) => {
  try {
    const input = (text || '').trim() || (m.quoted && (m.quoted.text || m.quoted.caption) || '')
    if (!input) throw `Contoh:\n${usedPrefix + command} ...`
    const params = {}
    if (input) params['q'] = input
    await m.reply(global.wait)
    const data = await lixeyApi('/api/info/gsmarena', params, { method: 'GET' })
    await sendLixeyResult(conn, m, data, 'Compare HP')
  } catch (e) {
    throw e?.message || e
  }
}

handler.help = ['comparehp <nama>']
handler.tags = ['tools']
handler.command = /^(comparehp|spekhp)$/i
handler.limit = 5
export default handler
