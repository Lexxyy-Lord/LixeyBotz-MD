import { lixeyApi, unwrap } from '../../lib/lixeyApi.js'
import { sticker5 } from '../../lib/sticker.js'
let handler = async (m, { conn }) => {
  const data = await lixeyApi('/api/search/stickerwa', { q: 'kucing' })
  const result = unwrap(data)
  const list = result?.data || result?.results || []
  const item = list[Math.floor(Math.random() * Math.max(list.length, 1))] || {}
  const url = item.image || item.url
  if (!url) throw 'Stiker kucing tidak ditemukan.'
  const stiker = await sticker5(null, url, global.packname, global.author)
  await conn.sendFile(m.chat, stiker, 'sticker.webp', '', m)
}
handler.command = ['stickerkucing', 'stikercat']
handler.help = ['stickerkucing']
handler.tags = ['sticker']
handler.limit = 5
export default handler
