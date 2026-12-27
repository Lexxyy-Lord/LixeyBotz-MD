import { lixeyApi } from '../../lib/lixeyApi.js'

let handler = async (m, { conn }) => {
  await m.reply('Sedang mengambil media...')
  const data = await lixeyApi('/api/nsfw/sendbokep', { count: 1 })
  const result = data?.result ?? data
  const item = (result?.results || [])[0] || result
  const url = item?.url || item?.video
  if (!url) throw 'API tidak mengembalikan media.'
  const capt = `${item?.caption || 'Random'}\n_${global.wm}_`
  const type = String(item?.type || '').toLowerCase()
  try {
    if (/image|photo|jpg|png/.test(type)) await conn.sendMessage(m.chat, { image: { url }, caption: capt }, { quoted: m })
    else await conn.sendMessage(m.chat, { video: { url }, mimetype: 'video/mp4', caption: capt }, { quoted: m })
  } catch {
    await m.reply(`${capt}\n\n${url}`)
  }
}

handler.help = ['sendbokep']
handler.tags = ['nsfw', 'premium']
handler.command = /^(sendbokep|randombokep)$/i
handler.private = true
handler.limit = 25
handler.premium = true
export default handler
