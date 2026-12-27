import { lixeyApi, lixeyBuffer, sendLixeyResult } from '../../lib/lixeyApi.js'

let handler = async (m, { conn, text, usedPrefix, command }) => {
  try {
  const input = (text || '').trim() || (m.quoted && (m.quoted.text || m.quoted.caption) || '')
  if (true && !input) throw `Contoh:\n${usedPrefix + command} contoh`
  const params = {}
  if (input) params['image'] = input

  await m.reply(global.wait)
  const data = await lixeyApi('/api/nsfw/nsfwcheck', params, { method: 'GET' })
  await sendLixeyResult(conn, m, data, 'NSFW Checker')
  } catch (e) {
    throw e?.message || e
  }
}

handler.help = ['nsfwdetector <url>']
handler.tags = ['nsfw', 'premium']
handler.command = /^(nsfwdetector|nsfwdetecd)$/i
handler.limit = 25

handler.premium = true
export default handler
