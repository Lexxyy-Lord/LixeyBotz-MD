import { lixeyApi, lixeyBuffer, sendLixeyResult } from '../../lib/lixeyApi.js'

let handler = async (m, { conn, text, usedPrefix, command }) => {
  try {
  const input = (text || '').trim() || (m.quoted && (m.quoted.text || m.quoted.caption) || '')
  if (true && !input) throw `Contoh:\n${usedPrefix + command} halo`
  const params = {}
  if (input) params['text'] = input

  await m.reply(global.wait)
  const data = await lixeyApi('/api/tools/fancytext', params, { method: 'GET' })
  await sendLixeyResult(conn, m, data, 'Fancy Text')
  } catch (e) {
    throw e?.message || e
  }
}

handler.help = ['font','styletext']
handler.tags = ['tools']
handler.command = /^(font|styletext)$/
handler.limit = 5

export default handler
