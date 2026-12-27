import { lixeyApi, sendLixeyResult } from '../../lib/lixeyApi.js'
let handler = async (m, { conn, text, usedPrefix, command }) => {
  if (!text || !text.includes('|')) throw `Contoh:\n${usedPrefix + command} Jakarta|Bandung`
  const [asal, tujuan] = text.split('|').map(s => s.trim())
  await m.reply(global.wait)
  const data = await lixeyApi('/api/tools/cek-jarak', { asal, tujuan })
  await sendLixeyResult(conn, m, data, 'Cek Jarak')
}
handler.help = ['jarak <asal>|<tujuan>']
handler.tags = ['internet']
handler.command = /^(jarak|cekjarak)$/i
handler.limit = 5
export default handler
