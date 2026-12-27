import { lixeyApi, lixeyBuffer, sendLixeyResult } from '../../lib/lixeyApi.js'

let handler = async (m, { conn, text, usedPrefix, command }) => {
  try {
  const input = (text || '').trim() || (m.quoted && (m.quoted.text || m.quoted.caption) || '')
  if (true && !input) throw `Masukkan URL Douyin.\nContoh:\n${usedPrefix + command} https://www.douyin.com/...`
  const params = {}
  if (input) params['url'] = input

  await m.reply(global.wait)
  const data = await lixeyApi('/api/downloader/douyin', params, { method: 'GET' })
  await sendLixeyResult(conn, m, data, 'Douyin Downloader')
  } catch (e) {
    throw e?.message || e
  }
}

handler.help = ['douyinsearch <url>']
handler.tags = ['search', 'internet']
handler.command = /^(douyinsearch|caridouyin|searchdouyin|douyins)$/
handler.limit = 10

export default handler
