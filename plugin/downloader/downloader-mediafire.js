import { lixeyApi, lixeyBuffer, sendLixeyResult } from '../../lib/lixeyApi.js'

let handler = async (m, { conn, text, usedPrefix, command }) => {
  try {
  const input = (text || '').trim() || (m.quoted && (m.quoted.text || m.quoted.caption) || '')
  if (true && !input) throw `Contoh:\n${usedPrefix + command} https://www.mediafire.com/file/xxxx/file.zip/file`
  const params = {}
  if (input) params['url'] = input

  await m.reply(global.wait)
  const data = await lixeyApi('/api/downloader/mediafire', params, { method: 'GET' })
  await sendLixeyResult(conn, m, data, 'MediaFire dl')
  } catch (e) {
    throw e?.message || e
  }
}

handler.help = ['mediafire']
handler.tags = ['downloader']
handler.command = /^(mediafire|mf)$/
handler.limit = 10

export default handler
