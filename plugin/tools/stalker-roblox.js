import { lixeyApi, lixeyBuffer, sendLixeyResult } from '../../lib/lixeyApi.js'

let handler = async (m, { conn, text, usedPrefix, command }) => {
  try {
  const input = (text || '').trim() || (m.quoted && (m.quoted.text || m.quoted.caption) || '')
  if (true && !input) throw `Contoh:\n${usedPrefix + command} builderman`
  const params = {}
  if (input) params['username'] = input

  await m.reply(global.wait)
  const data = await lixeyApi('/api/search/stalker-roblox', params, { method: 'GET' })
  await sendLixeyResult(conn, m, data, 'Roblox Stalker')
  } catch (e) {
    throw e?.message || e
  }
}

handler.help = ['stalkroblox <username>']
handler.tags = ['tools', 'stalk']
handler.command = /^(roblox|stalkroblox|rbx)$/
handler.limit = 5

export default handler
