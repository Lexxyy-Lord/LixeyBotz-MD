import { lixeyApi, sendLixeyResult } from '../../lib/lixeyApi.js'

let handler = async (m, { conn, text, usedPrefix, command }) => {
  if (!text) throw `Contoh:\n${usedPrefix + command} judul video`
  await m.reply(global.wait)
  const data = await lixeyApi('/api/downloader/ytsearch', { query: text.trim() })
  await sendLixeyResult(conn, m, data, 'YouTube Search')
}

handler.help = ['yts4 <pencarian>']
handler.tags = ['downloader']
handler.command = /^(yts4)$/i
handler.limit = 10
export default handler
