import { lixeyApi, lixeyBuffer, sendLixeyResult } from '../../lib/lixeyApi.js'

let handler = async (m, { conn, text, usedPrefix, command }) => {
  try {
  const input = (text || '').trim() || (m.quoted && (m.quoted.text || m.quoted.caption) || '')
  if (true && !input) throw `Contoh:\n${usedPrefix + command} halo`
  const params = {}
  if (input) params['q'] = input

  await m.reply(global.wait)
  const data = await lixeyApi('/api/search/resep', params, { method: 'GET' })
  await sendLixeyResult(conn, m, data, 'Cari Resep Masakan')
  } catch (e) {
    throw e?.message || e
  }
}

handler.help = ['searchresep', 'resep', 'cariresep']
handler.tags = ['tools']
handler.command = handler.help = ['searchresep', 'resep', 'cariresep']
handler.limit = 5

export default handler
