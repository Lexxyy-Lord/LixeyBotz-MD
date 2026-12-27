import { lixeyApi, sendLixeyResult } from '../../lib/lixeyApi.js'

let handler = async (m, { conn, text, usedPrefix, command }) => {
  try {
    const input = (text || '').trim() || (m.quoted && (m.quoted.text || m.quoted.caption) || '')
    if (!input) throw `Contoh:\n${usedPrefix + command} ...`
    const params = {}
    if (input) params['username'] = input
    await m.reply(global.wait)
    const data = await lixeyApi('/api/search/github-stalk', params, { method: 'GET' })
    await sendLixeyResult(conn, m, data, 'GitHub Stalk')
  } catch (e) {
    throw e?.message || e
  }
}

handler.help = ['ghstalk <username>']
handler.tags = ['stalk']
handler.command = /^(ghstalk|githubstalk)$/i
handler.limit = 5
export default handler
