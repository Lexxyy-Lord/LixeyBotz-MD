import { lixeyApi, sendLixeyResult } from '../../lib/lixeyApi.js'

let handler = async (m, { conn, text, usedPrefix, command }) => {
  try {
    const input = (text || '').trim() || (m.quoted && (m.quoted.text || m.quoted.caption) || '')
    
    const params = {}
    
    await m.reply(global.wait)
    const data = await lixeyApi('/api/games/ml-hero-list', params, { method: 'GET' })
    await sendLixeyResult(conn, m, data, 'Hero ML')
  } catch (e) {
    throw e?.message || e
  }
}

handler.help = ['heroml']
handler.tags = ['internet']
handler.command = /^(heroml|herolist)$/i
handler.limit = 5
export default handler
