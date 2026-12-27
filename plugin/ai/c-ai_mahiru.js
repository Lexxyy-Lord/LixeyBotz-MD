import { lixeyApi, lixeyBuffer, sendLixeyResult } from '../../lib/lixeyApi.js'

let handler = async (m, { conn, text, usedPrefix, command }) => {
  try {
  const input = (text || '').trim() || (m.quoted && (m.quoted.text || m.quoted.caption) || '')
  if (true && !input) throw `Contoh:\n${usedPrefix + command} halo`
  const params = {}
  if (input) params['text'] = input

  await m.reply(global.wait)
  const data = await lixeyApi('/api/ai/gemini', params, { method: 'GET' })
  await sendLixeyResult(conn, m, data, 'Gemini')
  } catch (e) {
    throw e?.message || e
  }
}

handler.help = ["mahiru"]
handler.tags = ["ai"]
handler.command = /^(mahiru)$/
handler.limit = 10
handler.group = true

export default handler
