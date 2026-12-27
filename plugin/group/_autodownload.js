import { lixeyApi, collectUrls, findTitle } from '../../lib/lixeyApi.js'
import { deductLimit, isPremiumUser, limitDeniedMessage } from '../../lib/premium.js'

const RULES = [
  { re: /https?:\/\/(?:(?:www|vt|vm|m)\.)?tiktok\.com\/\S+|https?:\/\/(?:www\.)?tt\.site\/\S+/i, paths: ['/api/downloader/tiktok', '/api/downloader/tiktok-v2', '/api/downloader/ssstik'] },
  { re: /https?:\/\/(?:www\.|v\.)?douyin\.com\/\S+/i, paths: ['/api/downloader/douyin'] },
  { re: /https?:\/\/(?:www\.|m\.)?(?:instagram\.com|instagr\.am)\/\S+/i, paths: ['/api/downloader/instagram', '/api/downloader/instagram-v2'] },
  { re: /https?:\/\/(?:web\.|www\.|m\.)?(?:facebook|fb)\.(?:com|watch)\/\S+/i, paths: ['/api/downloader/facebook'] },
  { re: /https?:\/\/(?:www\.)?(?:youtube\.com\/(?:watch\?v=|shorts\/)|youtu\.be\/)\S+/i, paths: ['/api/downloader/ytdl'] },
  { re: /https?:\/\/(?:(?:www\.)?pinterest\.[^/\s]+\/pin\/|pin\.it\/)\S+/i, paths: ['/api/downloader/pinterest'] },
  { re: /https?:\/\/open\.spotify\.com\/track\/\S+/i, paths: ['/api/downloader/spotify'] },
  { re: /https?:\/\/(?:www\.)?(?:twitter\.com|x\.com)\/\S+\/status\/\S+/i, paths: ['/api/downloader/twitter'] },
  { re: /https?:\/\/(?:www\.)?threads\.net\/\S+/i, paths: ['/api/downloader/threads'] },
  { re: /https?:\/\/(?:www\.)?capcut\.com\/\S+/i, paths: ['/api/downloader/capcut'] },
]

async function downloadOne(conn, m, url, paths) {
  let last = null
  for (const path of paths) {
    try {
      const data = await lixeyApi(path, { url })
      const payload = data?.data ?? data?.result ?? data
      const { videos, audios, images } = collectUrls(payload)
      const title = findTitle(payload)
      const capt = `乂 *AUTO DOWNLOAD*${title ? `\n◦ *Title* : ${title}` : ''}\n_${global.wm}_`
      if (videos.length) {
        await conn.sendFile(m.chat, videos[0], 'auto.mp4', capt, m)
        return
      }
      if (images.length) {
        for (const img of images.slice(0, 8)) await conn.sendFile(m.chat, img, 'auto.jpg', capt, m)
        return
      }
      if (audios.length) {
        await conn.sendMessage(m.chat, { audio: { url: audios[0] }, mimetype: 'audio/mpeg' }, { quoted: m })
        return
      }
      last = new Error('API tidak mengembalikan media.')
    } catch (e) {
      last = e
    }
  }
  if (last) console.log('autodownload:', last?.message || last)
}

let handler = m => m
handler.before = async function (m, { conn }) {
  const chat = global.db.data.chats[m.chat]
  if (!chat?.autodl || chat.isBanned || !m.text) return
  if (/^[=>.#/!]/.test(m.text) || !/https?:\/\//i.test(m.text)) return
  const text = m.text.replace(/\n+/g, ' ')
  const user = global.db.data.users[m.sender]
  const premium = isPremiumUser(m.sender, user)
  const cost = 10
  for (const rule of RULES) {
    const match = text.match(rule.re)
    if (!match) continue
    if (!premium && (Number(user?.limit) || 0) < cost) {
      await m.reply(limitDeniedMessage({ cost, remaining: user?.limit || 0, usedPrefix: '.' }))
      return
    }
    await conn.sendMessage(m.chat, { react: { text: '✅', key: m.key } }).catch(() => {})
    await downloadOne(conn, m, match[0], rule.paths)
    if (!premium && user) deductLimit(user, cost, false)
    break
  }
}
export default handler
