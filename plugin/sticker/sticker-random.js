import { lixeyApi, unwrap } from '../../lib/lixeyApi.js'
import { sticker5 } from '../../lib/sticker.js'

function pickImage(data) {
  const result = unwrap(data)
  const list = result?.data || result?.results || (Array.isArray(result) ? result : [])
  const item = list[Math.floor(Math.random() * Math.max(list.length, 1))] || {}
  return item.image || item.url || item.sticker || null
}

let handler = async (m, { conn, command }) => {
  const q = command.replace(/^s/, '')
  const data = await lixeyApi('/api/search/stickerwa', { q })
  const url = pickImage(data)
  if (!url) throw 'Stiker tidak ditemukan.'
  const stiker = await sticker5(null, url, global.packname, global.author)
  await conn.sendFile(m.chat, stiker, 'sticker.webp', '', m)
}
handler.command = handler.help = ['dinokuning', 'patrick', 'spongebob', 'doge', 'manusialidi', 'sdino', 'spatrick', 'sspongebob', 'sdoge', 'smanusialidi']
handler.tags = ['sticker']
handler.limit = 5
export default handler
