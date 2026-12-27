import { lixeyApi } from '../../lib/lixeyApi.js'
let handler = async (m) => {
  const data = await lixeyApi('/api/user/me', {})
  const r = data.result || data
  await m.reply(`Akun: ${r.username || '-'}\nKelas: ${r.className || '-'}\nPoin: ${r.points?.remainingText || r.points?.remaining || '-'}`)
}
handler.command = handler.help = ['checkexp','cekexp', 'expapi']
handler.tags = ['main']
handler.rowner = true
export default handler
