import { lixeyApi } from '../../lib/lixeyApi.js'

let handler = async (m, { text, usedPrefix, command }) => {
  if (!text) throw `Contoh: ${usedPrefix + command} halo`
  await m.reply(global.wait)
  const data = await lixeyApi('/api/ai/felixchat', { text })
  const answer = data?.result?.answer || data?.result || data?.output
  if (!answer) throw 'AI tidak mengembalikan jawaban.'
  await m.reply(String(answer))
}

handler.help = ['felixchat <teks>']
handler.tags = ['ai']
handler.command = /^(felixchat|felix)$/i
handler.limit = 10
export default handler
