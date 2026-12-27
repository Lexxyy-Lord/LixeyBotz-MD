import { lixeyApi } from '../../lib/lixeyApi.js'

let handler = async (m, { conn }) => {
  await m.reply('Sedang mengambil video...')
  const data = await lixeyApi('/api/nsfw/zpic', {})
  const result = data?.result ?? data
  const videoUrl = result?.video || result?.url
  if (!videoUrl) throw 'API tidak mengembalikan link video.'
  const capt = `乂 *ZPIC*\n_${global.wm}_`
  try {
    await conn.sendMessage(m.chat, { video: { url: videoUrl }, mimetype: 'video/mp4', caption: capt }, { quoted: m })
  } catch {
    await m.reply(`${capt}\n\n${videoUrl}`)
  }
}

handler.help = ['zpic']
handler.tags = ['nsfw', 'premium']
handler.command = /^(zpic)$/i
handler.private = true
handler.limit = 25
handler.premium = true
export default handler
