import { lixeyApi, lixeyBuffer, sendLixeyResult } from '../../lib/lixeyApi.js'

let handler = async (m, { conn, text, usedPrefix, command }) => {
  try {
  const input = (text || '').trim() || (m.quoted && (m.quoted.text || m.quoted.caption) || '')
  if (true && !input) throw `Contoh:\n${usedPrefix + command} https://example.com`
  const params = {}
  if (input) params['url'] = input

  await m.reply(global.wait)
  const data = await lixeyApi('/api/downloader/gdrive', params, { method: 'GET' })
  await sendLixeyResult(conn, m, data, 'Google Drive Downloader')
  } catch (e) {
    throw e?.message || e
  }
}

handler.help = ['gdrive','gdrivedl']
handler.tags = ['downloader']
handler.command = handler.help = ['gdrive','gdrivedl']
handler.limit = 10

export default handler
