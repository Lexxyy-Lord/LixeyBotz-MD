import { lixeyApi, lixeyBuffer, sendLixeyResult } from '../../lib/lixeyApi.js'

let handler = async (m, { conn, text, usedPrefix, command }) => {
  try {
  const input = (text || '').trim() || (m.quoted && (m.quoted.text || m.quoted.caption) || '')
  if (true && !input) throw `Contoh:\n${usedPrefix + command} halo`
  const params = {}
  if (input) params['text'] = input

  await m.reply(global.wait)
  const data = await lixeyApi('/api/ai/deepseek', params, { method: 'GET' })
  await sendLixeyResult(conn, m, data, 'Chat AI DeepSeek')
  } catch (e) {
    throw e?.message || e
  }
}

handler.help = ['lixeyai <teks>']
handler.tags = ['ai']
handler.command = /^(lixeyai)$/i


handler.limit = 10
export default handler
