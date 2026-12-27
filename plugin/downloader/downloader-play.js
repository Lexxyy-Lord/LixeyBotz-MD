import { lixeyApi, collectUrls, findTitle } from '../../lib/lixeyApi.js'

let handler = async (m, { conn, text, usedPrefix, command }) => {
  if (!text) throw `Masukkan judul lagu.\n\nContoh:\n${usedPrefix + command} akad payung teduh`
  await m.reply(global.wait)
  const search = await lixeyApi('/api/downloader/ytsearch', { query: text.trim(), limit: 1 })
  const list = search?.result?.results || search?.result || search?.results || []
  const first = Array.isArray(list) ? list[0] : list
  const url = first?.url || first?.link || first?.videoUrl
  if (!url) throw 'Lagu tidak ditemukan.'
  const data = await lixeyApi('/api/downloader/ytmp3', { url })
  const result = data?.result ?? data
  const audio = result?.download || result?.mp3 || collectUrls(result).audios[0]
  if (!audio) throw 'API tidak mengembalikan audio.'
  const title = result?.title || first?.title || findTitle(data) || text
  await m.reply(`◦ *Title* : ${title}\n◦ *URL* : ${url}\n_${global.wm}_`)
  await conn.sendMessage(m.chat, { audio: { url: audio }, mimetype: 'audio/mpeg' }, { quoted: m })
}

handler.help = ['play <judul>']
handler.tags = ['downloader']
handler.command = /^(play|song)$/i
handler.limit = 10
export default handler
