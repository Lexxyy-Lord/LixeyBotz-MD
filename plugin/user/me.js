import { lixeyApi } from '../../lib/lixeyApi.js'

let handler = async (m) => {
  const data = await lixeyApi('/api/user/me', {})
  const r = data.result || data
  const text = [
    '*AKUN LIXEY*',
    `Username: ${r.username || '-'}`,
    `Kelas: ${r.className || '-'}`,
    `Poin: ${r.points?.remainingText || r.points?.remaining || '-'}`,
    `Paket: ${r.plan?.status || '-'}`,
    `Server: ${r.serverTime?.text || '-'}`,
  ].join('\n')
  await m.reply(text)
}
handler.help = ['me']
handler.tags = ['user']
handler.command = /^me$/i
handler.rowner = true
export default handler
