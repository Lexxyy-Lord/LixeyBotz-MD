import { lixeyApi, lixeyBuffer, sendLixeyResult } from '../../lib/lixeyApi.js'

let handler = async (m, { conn, text, usedPrefix, command }) => {
  try {
  const input = (text || '').trim() || (m.quoted && (m.quoted.text || m.quoted.caption) || '')
  if (true && !input) throw `Contoh:\n${usedPrefix + command} https://example.com`
  const params = {}
  if (input) params['url'] = input

  await m.reply(global.wait)
  const data = await lixeyApi('/api/tools/img-to-prompt', params, { method: 'GET' })
  await sendLixeyResult(conn, m, data, 'Image to Prompt')
  } catch (e) {
    throw e?.message || e
  }
}

handler.help = ['img2prompt']
handler.tags = ['tools', 'premium']
handler.command = ['img2prompt']
handler.group = true

handler.limit = 25
handler.premium = true
export default handler
