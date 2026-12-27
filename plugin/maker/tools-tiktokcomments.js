import { lixeyApi, sendLixeyResult } from '../../lib/lixeyApi.js'

let handler = async (m, { conn, text, usedPrefix, command }) => {
  try {
    if (/^tiktokcomments$/i.test(command)) throw 'Fitur ini belum punya padanan di API Lixey.'
    const input = (text || '').trim() || (m.quoted && (m.quoted.text || m.quoted.caption) || '')
    if (!input) throw `Contoh:\n${usedPrefix + command} https://youtu.be/dQw4w9WgXcQ`
    await m.reply(global.wait)
    const data = await lixeyApi('/api/tools/youtube-comments', { url: input }, { method: 'GET' })
    await sendLixeyResult(conn, m, data, 'Komentar YouTube')
  } catch (e) {
    throw e?.message || e
  }
}

handler.help = ['tiktokcomments <url>', 'ytcomments <url>']
handler.tags = ['maker']
handler.command = /^(tiktokcomments|ytcomments)$/i
handler.limit = 5
export default handler
