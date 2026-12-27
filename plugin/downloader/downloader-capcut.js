import { lixeyApi, lixeyBuffer, sendLixeyResult } from '../../lib/lixeyApi.js'

let handler = async (m, { conn, text, usedPrefix, command }) => {
  try {
  const input = (text || '').trim() || (m.quoted && (m.quoted.text || m.quoted.caption) || '')
  if (true && !input) throw `Contoh:\n${usedPrefix + command} https://example.com`
  const params = {}
  if (input) params['url'] = input

  await m.reply(global.wait)
  const data = await lixeyApi('/api/downloader/capcut', params, { method: 'GET' })
  await sendLixeyResult(conn, m, data, 'Download template CapCut')
  } catch (e) {
    throw e?.message || e
  }
}

handler.help = ['cmd']
handler.tags = ['downloader']
handler.command = ['capcut','cc','capcutdl','ccdl']
handler.limit = 10
handler.group = true

export default handler
