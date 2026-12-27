import { lixeyApi, sendLixeyResult } from '../../lib/lixeyApi.js'
let handler = async (m, { conn }) => {
  await m.reply(global.wait)
  const data = await lixeyApi('/api/downloader/pinsearch', { query: 'pp couple aesthetic' })
  await sendLixeyResult(conn, m, data, 'PP Couple')
}
handler.help = ['ppcp']
handler.tags = ['internet']
handler.command = /^(ppcp|ppcouple)$/i
handler.limit = 10
export default handler
