import { lixeyApi, collectUrls, findTitle } from '../../lib/lixeyApi.js'

let handler = async (m, { conn, text, usedPrefix, command }) => {
  if (!text || !/^https?:\/\//i.test(text.trim())) throw `Masukkan URL video.\n\nContoh:\n${usedPrefix + command} https://www.xnxx.com/video-xxxx`
  await m.reply('Sedang memproses video...')
  const data = await lixeyApi('/api/nsfw/xnxxdl', { url: text.trim() })
  const result = data?.result ?? data
  const { videos } = collectUrls(result)
  const url = videos[0] || result?.high || result?.low || result?.url
  if (!url) throw 'API tidak mengembalikan link download.'
  const capt = `乂 *XNXX*${findTitle(result) ? `\n◦ *Title* : ${findTitle(result)}` : ''}\n_${global.wm}_`
  try {
    await conn.sendMessage(m.chat, { video: { url }, mimetype: 'video/mp4', caption: capt }, { quoted: m })
  } catch {
    await m.reply(`${capt}\n\nLink download:\n${url}`)
  }
}

handler.help = ['xnxxdl <url>']
handler.tags = ['nsfw', 'premium']
handler.command = /^(xnxxdl|xnxxdown|xnxx)$/i
handler.private = true
handler.limit = 25
handler.premium = true
export default handler
