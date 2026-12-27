import { lixeyApi, unwrap } from '../../lib/lixeyApi.js'

let handler = async (m, { text, usedPrefix, command }) => {
  if (!text || text.split('|').length < 4) {
    throw `Contoh:\n${usedPrefix + command} nama1|01-01-2000|nama2|02-02-2001`
  }
  const [nama1, tanggal1, nama2, tanggal2] = text.split('|').map(s => s.trim())
  await m.reply(global.wait)
  const data = await lixeyApi('/api/fun/primbon-cinta', { nama1, tanggal1, nama2, tanggal2 })
  const result = unwrap(data)
  const teks = typeof result === 'string' ? result : JSON.stringify(result, null, 2)
  await m.reply(teks)
}

handler.help = ['ramalanjodoh <nama1>|<tgl1>|<nama2>|<tgl2>']
handler.tags = ['primbon']
handler.command = /^(ramalanjodoh)$/i
handler.limit = 5
export default handler
