import { lixeyApi, sendLixeyResult } from '../../lib/lixeyApi.js'
import uploadFile from '../../lib/uploadFile.js'

let handler = async (m, { conn, text, usedPrefix, command }) => {
  let url = /^https?:\/\//i.test((text || '').trim()) ? text.trim() : ''
  if (!url) {
    const q = m.quoted ? m.quoted : m
    const mime = (q.msg || q).mimetype || ''
    if (/audio|video/.test(mime)) {
      url = await uploadFile(await q.download())
    }
  }
  if (!url) throw `Kirim URL audio atau balas audio/video.\nContoh:\n${usedPrefix + command} https://example.com/lagu.mp3`
  await m.reply(global.wait)
  const data = await lixeyApi('/api/music/vocal-remove-zenzz', { url })
  await sendLixeyResult(conn, m, data, 'Pisah Vokal')
}

handler.help = ['vocalremover <url>', 'instrumenremover <url>']
handler.tags = ['tools']
handler.command = /^(vocalremover|instrumenremover)$/i
handler.limit = 10
export default handler
