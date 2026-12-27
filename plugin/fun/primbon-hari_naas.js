import { lixeyApi, lixeyBuffer, sendLixeyResult } from '../../lib/lixeyApi.js'

let handler = async (m, { conn, text, usedPrefix, command }) => {
  try {
  const input = (text || '').trim() || (m.quoted && (m.quoted.text || m.quoted.caption) || '')
  if (true && !input) throw `Contoh:\n${usedPrefix + command} 15-08-1995`
  const params = {}
  if (input) params['tanggal'] = input

  await m.reply(global.wait)
  const data = await lixeyApi('/api/fun/primbon-hari-naas', params, { method: 'GET' })
  await sendLixeyResult(conn, m, data, 'Primbon Hari Naas')
  } catch (e) {
    throw e?.message || e
  }
}

handler.help = ['harinaas']
handler.tags = ['fun']
handler.command = /^(harinaas)$/
handler.group = true

handler.limit = 5
export default handler
