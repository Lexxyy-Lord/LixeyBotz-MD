import { lixeyApi, lixeyBuffer, sendLixeyResult } from '../../lib/lixeyApi.js'

let handler = async (m, { conn, text, usedPrefix, command }) => {
  try {
  const input = (text || '').trim() || (m.quoted && (m.quoted.text || m.quoted.caption) || '')
  if (true && !input) throw `Contoh:\n${usedPrefix + command} halo`
  const params = {}
  if (input) params['prompt'] = input

  await m.reply(global.wait)
  const data = await lixeyApi('/api/ai/text2img', params, { method: 'GET' })
  await sendLixeyResult(conn, m, data, 'Text To Image')
  } catch (e) {
    throw e?.message || e
  }
}

handler.help = ['aistiker <prompt>']
handler.tags = ['sticker', 'premium']
handler.command = /^(aistiker|ai?s|aisticker|stickerai)$/
handler.limit = 25

handler.premium = true
export default handler
