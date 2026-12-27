import { lixeyApi, lixeyBuffer, sendLixeyResult } from '../../lib/lixeyApi.js'

let handler = async (m, { conn, text, usedPrefix, command }) => {
  try {
  const input = (text || '').trim() || (m.quoted && (m.quoted.text || m.quoted.caption) || '')
  if (true && !input) throw `Contoh:\n${usedPrefix + command} https://example.com`
  const params = {}
  if (input) params['url'] = input

  await m.reply(global.wait)
  const data = await lixeyApi('/api/tools/hd-gambar', params, { method: 'GET' })
  await sendLixeyResult(conn, m, data, 'HD Gambar')
  } catch (e) {
    throw e?.message || e
  }
}

handler.help = ['hd', 'hd2', 'hd3','removebg','nobg']
handler.tags = ['tools', 'premium']
handler.command = handler.help = ['hd', 'hd2', 'hd3','removebg','nobg']


handler.limit = 25
handler.premium = true
export default handler
