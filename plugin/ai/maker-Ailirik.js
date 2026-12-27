import { lixeyApi, unwrap } from '../../lib/lixeyApi.js'
let handler = async (m, { text, usedPrefix, command }) => {
  if (!text) throw `Masukkan prompt lirik.\nContoh: ${usedPrefix + command} salahkah aku`
  await m.reply(global.wait)
  const data = await lixeyApi('/api/ai/gemini', { text: `Buat lirik lagu bahasa Indonesia tentang: ${text}` })
  const answer = data?.output || unwrap(data)
  if (!answer) throw 'AI tidak mengembalikan lirik.'
  await m.reply(String(answer))
}
handler.help = ['ailirik <prompt>']
handler.tags = ['ai']
handler.command = /^(ailirik|generatelirik)$/i
handler.limit = 10
export default handler
