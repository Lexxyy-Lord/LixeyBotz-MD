import { lixeyApi, lixeyBuffer, sendLixeyResult } from '../../lib/lixeyApi.js'

let handler = async (m, { conn, text, usedPrefix, command }) => {
  try {
  const input = (text || '').trim() || (m.quoted && (m.quoted.text || m.quoted.caption) || '')
  if (true && !input) throw `Contoh:\n${usedPrefix + command} budi`
  const params = {}
  if (input) params['name'] = input

  await m.reply(global.wait)
  const data = await lixeyApi('/api/fun/arti-nama', params, { method: 'GET' })
  await sendLixeyResult(conn, m, data, 'Arti Nama')
  } catch (e) {
    throw e?.message || e
  }
}

handler.help = ['artinama']
handler.tags = ['fun']
handler.command = /^(artinama)$/
handler.group = true

handler.limit = 5
export default handler
