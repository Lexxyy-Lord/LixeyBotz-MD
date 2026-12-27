import { lixeyApi, sendLixeyResult } from '../../lib/lixeyApi.js'

let handler = async (m, { conn, text, usedPrefix, command }) => {
  if (!text) throw `Masukkan nama paket.\nContoh: ${usedPrefix + command} axios`
  const data = await lixeyApi('/api/search/npm', { q: text.trim() })
  await sendLixeyResult(conn, m, data, 'NPM Search')
}

handler.help = ['npmsearch <query>']
handler.tags = ['tools']
handler.command = /^npm(js|search)?$/i
handler.limit = 5
export default handler
