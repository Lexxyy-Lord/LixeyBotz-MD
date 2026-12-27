import { lixeyApi, sendLixeyResult } from '../../lib/lixeyApi.js'

let handler = async (m, { conn, text, usedPrefix, command }) => {
  try {
    const input = (text || '').trim() || (m.quoted && (m.quoted.text || m.quoted.caption) || '')
    
    const params = {}
    
    await m.reply(global.wait)
    const data = await lixeyApi('/api/info/berita-antara', params, { method: 'GET' })
    await sendLixeyResult(conn, m, data, 'Koran')
  } catch (e) {
    throw e?.message || e
  }
}

handler.help = ['koranfajar']
handler.tags = ['news']
handler.command = /^(koranfajar)$/i
handler.limit = 5
export default handler
