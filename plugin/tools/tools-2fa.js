import { lixeyApi, lixeyBuffer, sendLixeyResult } from '../../lib/lixeyApi.js'

let handler = async (m, { conn, text, usedPrefix, command }) => {
  try {
  const input = (text || '').trim() || (m.quoted && (m.quoted.text || m.quoted.caption) || '')
  if (true && !input) throw `Contoh:\n${usedPrefix + command} contoh`
  const params = {}
  if (input) params['secret'] = input

  await m.reply(global.wait)
  const data = await lixeyApi('/api/tools/totp', params, { method: 'GET' })
  await sendLixeyResult(conn, m, data, 'TOTP Generator')
  } catch (e) {
    throw e?.message || e
  }
}

handler.help = ['2fa', 'authenticator', 'autentikator']
handler.tags = ['tools']
handler.command = handler.help = ['2fa', 'authenticator', 'autentikator']
handler.limit = 5

export default handler
