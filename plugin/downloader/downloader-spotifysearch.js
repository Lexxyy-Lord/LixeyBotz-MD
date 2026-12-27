import { lixeyApi, sendLixeyResult } from '../../lib/lixeyApi.js'

let handler = async (m, { conn, text, usedPrefix, command }) => {
  if (!text) throw `Contoh:\n${usedPrefix + command} judul lagu`
  await m.reply(global.wait)
  const data = await lixeyApi('/api/downloader/spotify-search', { q: text.trim() })
  await sendLixeyResult(conn, m, data, 'Spotify Search')
}

handler.help = ['spotifysearch <query>']
handler.tags = ['downloader']
handler.command = /^(spotifysearch)$/i
handler.limit = 10
export default handler
