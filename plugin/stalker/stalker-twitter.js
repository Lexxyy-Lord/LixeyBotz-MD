import { lixeyApi, sendLixeyResult } from '../../lib/lixeyApi.js'

let handler = async (m, { conn, text, usedPrefix, command }) => {
  try {
    const input = (text || '').trim() || (m.quoted && (m.quoted.text || m.quoted.caption) || '')
    if (!input) throw `Contoh:\n${usedPrefix + command} jokowi`
    const username = input.replace(/^@/, '').replace(/^https?:\/\/(?:www\.)?(?:twitter|x)\.com\//i, '').split(/[/?#]/)[0]
    if (!username) throw `Contoh:\n${usedPrefix + command} jokowi`
    await m.reply(global.wait)
    const data = await lixeyApi('/api/search/twitter-stalk', { username }, { method: 'GET' })
    await sendLixeyResult(conn, m, data, 'Twitter Stalk')
  } catch (e) {
    throw e?.message || e
  }
}

handler.help = ['twitterstalk <username>']
handler.tags = ['stalk']
handler.command = /^(twstalk|twitterstalk)$/
handler.limit = 10

export default handler
