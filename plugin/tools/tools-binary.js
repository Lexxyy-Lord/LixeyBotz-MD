import { lixeyApi, unwrap } from '../../lib/lixeyApi.js'

let handler = async (m, { text, usedPrefix, command }) => {
  if (!text) throw `Masukkan teks.\nContoh: ${usedPrefix + command} halo`
  const data = await lixeyApi('/api/converter/binary', { action: 'textToBinary', data: text }, { method: 'POST' })
  const result = unwrap(data)
  const out = typeof result === 'string' ? result : (result?.binary || result?.result || result?.data || JSON.stringify(result))
  await m.reply(`Teks: ${text}\nBinary: ${out}`)
}

handler.help = ['binary <teks>']
handler.tags = ['tools']
handler.command = /^(binary)$/i
handler.limit = 10
export default handler
