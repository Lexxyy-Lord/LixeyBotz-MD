import { lixeyApi, lixeyBuffer, sendLixeyResult } from '../../lib/lixeyApi.js'

let handler = async (m, { conn, text, usedPrefix, command }) => {
  try {
  const input = (text || '').trim() || (m.quoted && (m.quoted.text || m.quoted.caption) || '')
  if (true && !input) throw `Contoh:\n${usedPrefix + command} contoh`
  const params = {}
  if (input) params['kota'] = input

  await m.reply(global.wait)
  const data = await lixeyApi('/api/info/cuaca-kota', params, { method: 'GET' })
  await sendLixeyResult(conn, m, data, 'Cuaca Kota')
  } catch (e) {
    throw e?.message || e
  }
}

handler.help = ['cuaca']
handler.tags = ['internet']
handler.command = /^(cuaca|weather)$/


handler.limit = 5
export default handler
