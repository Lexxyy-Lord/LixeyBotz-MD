import { lixeyApi, lixeyBuffer, sendLixeyResult } from '../../lib/lixeyApi.js'

let handler = async (m, { conn, text, usedPrefix, command }) => {
  try {
  const input = (text || '').trim() || (m.quoted && (m.quoted.text || m.quoted.caption) || '')
  if (true && !input) throw `Contoh:\n${usedPrefix + command} https://chat.whatsapp.com/xxxx`
  const params = {}
  if (input) params['url'] = input

  await m.reply(global.wait)
  const data = await lixeyApi('/api/info/whatsapp-group', params, { method: 'GET' })
  await sendLixeyResult(conn, m, data, 'WhatsApp Group Info')
  } catch (e) {
    throw e?.message || e
  }
}

handler.help = ['carigrup <pencarian>']
handler.tags = ['tools']
handler.command = /^carig(ro?up|c)/
handler.limit = 5

export default handler
