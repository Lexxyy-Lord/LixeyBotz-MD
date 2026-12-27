import { lixeyApi, lixeyBuffer, sendLixeyResult } from '../../lib/lixeyApi.js'

let handler = async (m, { conn, text, usedPrefix, command }) => {
  try {
  const input = (text || '').trim() || (m.quoted && (m.quoted.text || m.quoted.caption) || '')
  if (true && !input) throw `Contoh:\n${usedPrefix + command} https://picsum.photos/300/300.jpg`
  const params = {}
  if (input) params['url'] = input

  await m.reply(global.wait)
  const data = await lixeyApi('/api/tools/upscale-v4', params, { method: 'GET' })
  await sendLixeyResult(conn, m, data, 'Image Upscaler V4')
  } catch (e) {
    throw e?.message || e
  }
}

handler.help = ['remini2 <scale>']
handler.tags = ['tools', 'premium']
handler.command = ['remini2']
handler.group = true

handler.limit = 25
handler.premium = true
export default handler
