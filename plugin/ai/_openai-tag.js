import { lixeyApi, unwrap } from '../../lib/lixeyApi.js'
let handler = async (m, { conn, text }) => {
  if (!text) return
  await m.reply(global.wait)
  const data = await lixeyApi('/api/ai/gemini', { text })
  const answer = data?.output || unwrap(data)
  await m.reply(String(answer))
}
handler.help = ['aitag']
handler.tags = ['ai']
handler.command = /^(aitag)$/i
handler.limit = 10
export default handler
