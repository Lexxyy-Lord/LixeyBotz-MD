import { lixeyApi, lixeyBuffer, sendLixeyResult } from '../../lib/lixeyApi.js'

let handler = async (m, { conn, text, usedPrefix, command }) => {
  try {
  const input = (text || '').trim() || (m.quoted && (m.quoted.text || m.quoted.caption) || '')
  if (true && !input) throw `Contoh:\n${usedPrefix + command} home`
  const params = {}
  if (input) params['q'] = input

  await m.reply(global.wait)
  const data = await lixeyApi('/api/info/inews', params, { method: 'GET' })
  await sendLixeyResult(conn, m, data, 'iNews')
  } catch (e) {
    throw e?.message || e
  }
}

handler.help = ['Inews']
handler.tags = ['news']
handler.command = /^(Inews)$/
handler.group = true

handler.limit = 5
export default handler
