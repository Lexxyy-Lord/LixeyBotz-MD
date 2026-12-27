import { lixeyApi, unwrap } from '../../lib/lixeyApi.js'
let handler = async (m, { text, usedPrefix, command }) => {
  if (!text) throw `Contoh: ${usedPrefix + command} halo`
  await m.reply(global.wait)
  const data = await lixeyApi('/api/ai/felixchat', { text })
  const answer = data?.output || data?.result?.answer || unwrap(data)
  if (!answer) throw 'AI tidak mengembalikan jawaban.'
  await m.reply(String(typeof answer === 'string' ? answer : (answer.answer || answer.text || JSON.stringify(answer))))
}
handler.help = ['cai <teks>']
handler.tags = ['ai']
handler.command = /^(cai|characterai)$/i
handler.limit = 10
export default handler
