import { lixeyApi, lixeyBuffer, sendLixeyResult } from '../../lib/lixeyApi.js'

let handler = async (m, { conn, text, usedPrefix, command }) => {
  try {
  const input = (text || '').trim() || (m.quoted && (m.quoted.text || m.quoted.caption) || '')
  if (true && !input) throw `Contoh:\n${usedPrefix + command} halo`
  const params = {}
  if (input) params['keyword'] = input

  await m.reply(global.wait)
  const data = await lixeyApi('/api/islamic/quransearch', params, { method: 'GET' })
  await sendLixeyResult(conn, m, data, 'Search Ayat Al-Quran')
  } catch (e) {
    throw e?.message || e
  }
}

handler.help = ['tafsir']
handler.tags = ['islamic']
handler.command = /^(tafsir)$/
handler.group = true

handler.limit = 5
export default handler
