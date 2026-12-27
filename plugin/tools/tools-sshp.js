import { lixeyApi, lixeyBuffer, sendLixeyResult } from '../../lib/lixeyApi.js'

let handler = async (m, { conn, text, usedPrefix, command }) => {
  try {
  const input = (text || '').trim() || (m.quoted && (m.quoted.text || m.quoted.caption) || '')
  if (true && !input) throw `Contoh:\n${usedPrefix + command} https://example.com`
  const params = {}
  if (input) params['url'] = input

  await m.reply(global.wait)
  const file = await lixeyBuffer('/api/tools/ssweb', params, { method: 'GET' })
  const type = file.contentType || ''
  if (/image/.test(type)) await conn.sendMessage(m.chat, { image: file.buffer, caption: global.wm }, { quoted: m })
  else if (/video/.test(type)) await conn.sendMessage(m.chat, { video: file.buffer, caption: global.wm }, { quoted: m })
  else if (/audio/.test(type)) await conn.sendMessage(m.chat, { audio: file.buffer, mimetype: 'audio/mpeg' }, { quoted: m })
  else await sendLixeyResult(conn, m, file, 'ssweb')
  } catch (e) {
    throw e?.message || e
  }
}

handler.help = ['sshp', 'sshandphone', 'sstablet']
handler.tags = ['tools']
handler.command = ['sshp', 'sshandphone', 'sstablet',]
handler.limit = 10

export default handler
