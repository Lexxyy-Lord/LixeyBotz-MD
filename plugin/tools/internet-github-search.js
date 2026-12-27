import { lixeyApi, sendLixeyResult } from '../../lib/lixeyApi.js'

let handler = async (m, { conn, text, usedPrefix, command }) => {
  if (!text) throw `Cari apa?\nContoh: ${usedPrefix + command} lixeybotz`
  const data = await lixeyApi('/api/search/github', { q: text.trim() })
  await sendLixeyResult(conn, m, data, 'GitHub Search')
}

handler.help = ['githubsearch <pencarian>']
handler.tags = ['tools']
handler.command = /^g(ithub|h)search$/i
handler.limit = 5
export default handler
