import { lixeyApi, sendLixeyResult } from '../../lib/lixeyApi.js'

let handler = async (m, { conn, text, usedPrefix, command }) => {
  try {
    const input = (text || '').trim() || (m.quoted && (m.quoted.text || m.quoted.caption) || '')
    if (!input) throw `Contoh:\n${usedPrefix + command} ...`
    const params = {}
    if (input) params['query'] = input
    await m.reply(global.wait)
    const data = await lixeyApi('/api/downloader/pinsearch', params, { method: 'GET' })
    await sendLixeyResult(conn, m, data, 'Wallpaper')
  } catch (e) {
    throw e?.message || e
  }
}

handler.help = ['wallpaper2 <query>']
handler.tags = ['maker']
handler.command = /^(wallpaper2)$/i
handler.limit = 10
export default handler
