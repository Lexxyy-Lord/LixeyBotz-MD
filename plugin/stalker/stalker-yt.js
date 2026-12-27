import { lixeyApi, lixeyBuffer, sendLixeyResult } from '../../lib/lixeyApi.js'

let handler = async (m, { conn, text, usedPrefix, command }) => {
  try {
  const input = (text || '').trim() || (m.quoted && (m.quoted.text || m.quoted.caption) || '')
  if (true && !input) throw `Contoh:\n${usedPrefix + command} @MrBeast`
  const params = {}
  if (input) params['channel'] = input

  await m.reply(global.wait)
  const data = await lixeyApi('/api/info/shoutotb', params, { method: 'GET' })
  await sendLixeyResult(conn, m, data, 'ShoutOTB')
  } catch (e) {
    throw e?.message || e
  }
}

handler.help = ['ytstalk <username>']
handler.tags = ['stalk']
handler.command = /^(ytstalk)$/
handler.limit = 5

export default handler
