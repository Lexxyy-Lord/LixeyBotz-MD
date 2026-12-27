import { lixeyApi, collectUrls, findTitle } from '../../lib/lixeyApi.js'

let handler = async (m, { conn, text, usedPrefix, command }) => {
  if (!text) throw `Berikan URL YouTube.\nContoh: ${usedPrefix + command} https://youtu.be/xxxx`
  await m.reply(global.wait)
  const data = await lixeyApi('/api/downloader/ytmp3', { url: text.trim() })
  const result = data?.result ?? data
  const audio = result?.download || result?.mp3 || result?.url || collectUrls(result).audios[0] || collectUrls(result).others[0]
  if (!audio) throw 'API tidak mengembalikan file audio.'
  const title = result?.title || findTitle(data) || 'YouTube Audio'
  await conn.sendMessage(m.chat, { audio: { url: audio }, mimetype: 'audio/mpeg' }, { quoted: m })
  await m.reply(`*${title}*\n_${global.wm}_`)
}

handler.command = handler.help = ['ytaudio']
handler.tags = ['downloader']
handler.limit = 10
export default handler
