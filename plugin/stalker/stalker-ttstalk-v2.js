import { lixeyApi, lixeyBuffer, sendLixeyResult } from '../../lib/lixeyApi.js'

let handler = async (m, { conn, text, usedPrefix, command }) => {
  try {
  const input = (text || '').trim() || (m.quoted && (m.quoted.text || m.quoted.caption) || '')
  if (true && !input) throw `Contoh:\n${usedPrefix + command} instagram`
  const params = {}
  if (input) params['username'] = input

  await m.reply(global.wait)
  const data = await lixeyApi('/api/search/tiktok-stalker', params, { method: 'GET' })
  await sendLixeyResult(conn, m, data, 'TikTok Stalker')
  } catch (e) {
    throw e?.message || e
  }
}

handler.help = ['stalktiktok <username>']
handler.tags = ['stalk', 'tools']
handler.command = /^(stalktiktok|stalktt|ttstalk2)$/
handler.limit = 5

export default handler
