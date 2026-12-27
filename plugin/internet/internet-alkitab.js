import { lixeyApi, sendLixeyResult } from '../../lib/lixeyApi.js'

let handler = async (m, { conn, text, usedPrefix, command }) => {
  if (!text) throw `Teksnya mana?\nContoh:\n${usedPrefix + command} kejadian`
  await m.reply(global.wait)
  const data = await lixeyApi('/api/search/alkitab', { q: text.trim() })
  await sendLixeyResult(conn, m, data, 'Alkitab')
}

handler.help = ['alkitab <pencarian>']
handler.tags = ['internet']
handler.command = /^(alkitab)$/i
handler.limit = 5
export default handler
