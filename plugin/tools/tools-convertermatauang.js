import { lixeyApi, sendLixeyResult } from '../../lib/lixeyApi.js'

let handler = async (m, { conn, text, usedPrefix, command }) => {
  if (!text) throw `Contoh:\n${usedPrefix + command} 100 USD IDR`
  const parts = text.trim().split(/\s+/)
  let amount = 1
  let from
  let to
  if (parts.length >= 3 && !Number.isNaN(Number(parts[0]))) {
    amount = Number(parts[0])
    from = parts[1]
    to = parts[2]
  } else if (parts.length >= 2) {
    from = parts[0]
    to = parts[1]
  } else {
    throw `Contoh:\n${usedPrefix + command} 100 USD IDR`
  }
  await m.reply(global.wait)
  const data = await lixeyApi('/api/converter/currency', { from: from.toUpperCase(), to: to.toUpperCase(), amount })
  await sendLixeyResult(conn, m, data, 'Konversi Mata Uang')
}

handler.help = ['matauang <jumlah> <dari> <ke>']
handler.tags = ['tools']
handler.command = /^(matauang|convertuang|konversiuang)$/i
handler.limit = 10
export default handler
