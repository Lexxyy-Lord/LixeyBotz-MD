import { lixeyApi, lixeyBuffer, sendLixeyResult } from '../../lib/lixeyApi.js'

let handler = async (m, { conn, text, usedPrefix, command }) => {
  try {
  const input = (text || '').trim() || (m.quoted && (m.quoted.text || m.quoted.caption) || '')
  if (true && !input) throw `Contoh:\n${usedPrefix + command} contoh`
  const params = {}
  if (input) params['name'] = input

  await m.reply(global.wait)
  const data = await lixeyApi('/api/islamic/kisah-nabi', params, { method: 'GET' })
  await sendLixeyResult(conn, m, data, 'Kisah Nabi')
  } catch (e) {
    throw e?.message || e
  }
}

handler.help = ['kisahnabi2']
handler.tags = ['islamic']
handler.command = /^(kisahnabi2)$/
handler.group = true

handler.limit = 5
export default handler
