import { lixeyApi, lixeyBuffer, sendLixeyResult } from '../../lib/lixeyApi.js'

let handler = async (m, { conn, text, usedPrefix, command }) => {
  try {
  const input = (text || '').trim() || (m.quoted && (m.quoted.text || m.quoted.caption) || '')
  if (true && !input) throw `Contoh:\n${usedPrefix + command} 0800000000000`
  const params = {}
  if (input) params['nomor'] = input

  await m.reply(global.wait)
  const data = await lixeyApi('/api/fun/primbon-nomor-hoki', params, { method: 'GET' })
  await sendLixeyResult(conn, m, data, 'Primbon Nomor Hoki')
  } catch (e) {
    throw e?.message || e
  }
}

handler.help = ['nomerhoki nomor?']
handler.tags = ['fun']
handler.command = /^(nomerhoki)$/
handler.group = true

handler.limit = 5
export default handler
