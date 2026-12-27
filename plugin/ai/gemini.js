import { lixeyApi } from '../../lib/lixeyApi.js'

let handler = async (m, { text, usedPrefix, command }) => {
  if (!text) throw `Contoh: ${usedPrefix + command} apa itu fotosintesis?`
  await m.reply(global.wait)
  const data = await lixeyApi('/api/ai/gemini', { text })
  const answer = data?.output || data?.result?.answer || data?.result || data?.message
  if (!answer) throw 'AI tidak mengembalikan jawaban.'
  await m.reply(String(answer))
}

handler.help = ['gemini <teks>', 'ai <teks>']
handler.tags = ['ai']
handler.command = /^(gemini|ai)$/i
handler.limit = 10
export default handler
