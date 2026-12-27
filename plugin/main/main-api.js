import { lixeyApi } from '../../lib/lixeyApi.js'
let handler = async (m) => {
  const data = await lixeyApi('/api/info/cekapikey', {})
  const r = data.data || data.result || data
  await m.reply(`API key aktif.\nPremium: ${r.premium}\nLimit: ${r.limit ?? '-'}`)
}
handler.command = handler.help = ['checkapi','api']
handler.tags = ['main']
handler.private = true
handler.rowner = true
export default handler
