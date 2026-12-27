import { lixeyApi, lixeyBuffer, sendLixeyResult } from '../../lib/lixeyApi.js'

let handler = async (m, { conn, text, usedPrefix, command }) => {
  try {
  const input = (text || '').trim() || (m.quoted && (m.quoted.text || m.quoted.caption) || '')
  if (true && !input) throw `Contoh:\n${usedPrefix + command} halo`
  const params = {}
  if (input) params['q'] = input

  await m.reply(global.wait)
  const data = await lixeyApi('/api/islamic/doa-harian', params, { method: 'GET' })
  await sendLixeyResult(conn, m, data, 'Doa Harian')
  } catch (e) {
    throw e?.message || e
  }
}

handler.help = ['niatmaghrib']
handler.tags = ['islamic']
handler.command = /^(niatmaghrib)$/
handler.group = true

handler.limit = 5
export default handler
