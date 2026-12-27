import { lixeyApi, lixeyBuffer, sendLixeyResult } from '../../lib/lixeyApi.js'

let handler = async (m, { conn, text, usedPrefix, command }) => {
  try {
  const input = (text || '').trim() || (m.quoted && (m.quoted.text || m.quoted.caption) || '')
  if (true && !input) throw `Contoh:\n${usedPrefix + command} https://l.likee.video/v/xxxxxx`
  const params = {}
  if (input) params['url'] = input

  await m.reply(global.wait)
  const data = await lixeyApi('/api/downloader/likee', params, { method: 'GET' })
  await sendLixeyResult(conn, m, data, 'Likee Downloader')
  } catch (e) {
    throw e?.message || e
  }
}

handler.help = ['likee']
handler.tags = ['downloader']
handler.command = handler.help = ['likee']
handler.limit = 10

export default handler
