import { lixeyApi, lixeyBuffer, sendLixeyResult } from '../../lib/lixeyApi.js'

let handler = async (m, { conn, text, usedPrefix, command }) => {
  try {
  const input = (text || '').trim() || (m.quoted && (m.quoted.text || m.quoted.caption) || '')
  if (true && !input) throw `Contoh:\n${usedPrefix + command} contoh`
  const params = {}
  if (input) params['kategori'] = input

  await m.reply(global.wait)
  const data = await lixeyApi('/api/info/berita-antara', params, { method: 'GET' })
  await sendLixeyResult(conn, m, data, 'Berita Antara')
  } catch (e) {
    throw e?.message || e
  }
}

handler.help = ['cnbc']
handler.tags = ['news']
handler.command = /^(cnbc)$/
handler.group = true

handler.limit = 5
export default handler
