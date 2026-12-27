import { lixeyApi, sendLixeyResult } from '../../lib/lixeyApi.js'

let handler = async (m, { conn, text, usedPrefix, command }) => {
  if (!text) throw `Contoh:\n${usedPrefix + command} https://github.com/user/repo`
  const url = /^https?:\/\//i.test(text.trim()) ? text.trim() : `https://github.com/${text.trim()}`
  await m.reply(global.wait)
  const data = await lixeyApi('/api/downloader/github', { url })
  await sendLixeyResult(conn, m, data, 'GitHub Download')
}

handler.help = ['githubdl <url>']
handler.tags = ['github']
handler.command = /^(githubdl)$/i
handler.limit = 10
export default handler
