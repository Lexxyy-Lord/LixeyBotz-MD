import { lixeyApi, lixeyBuffer, sendLixeyResult } from '../../lib/lixeyApi.js'

let handler = async (m, { conn, text, usedPrefix, command }) => {
  try {
  const params = {}

  await m.reply(global.wait)
  const data = await lixeyApi('/api/fun/bucin', params, { method: 'GET' })
  await sendLixeyResult(conn, m, data, 'Bucin')
  } catch (e) {
    throw e?.message || e
  }
}

handler.help = ['bucin', 'katailham', 'katadilan', 'fiersa', 'nyindir', 'ngawur', 'jawa', 'quotes','sunda','batak', 'aceh', 'cina', 'minangkabau']
handler.tags = ['quotes']
handler.command = /^(bucin|katailham|katadilan|fiersa|nyindir|ngawur|jawa|quotes|sunda|batak|aceh|cina|minangkabau)$/


handler.limit = 5
export default handler
