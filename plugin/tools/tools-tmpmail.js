import { lixeyApi, unwrap } from '../../lib/lixeyApi.js'

let handler = async (m, { conn, command, usedPrefix }) => {
  conn.sessionsMail = conn.sessionsMail || {}
  for (const user of Object.keys(conn.sessionsMail)) {
    if (Date.now() - conn.sessionsMail[user].createdAt > 30 * 60 * 1000) delete conn.sessionsMail[user]
  }
  if (command === 'tempmail') {
    if (conn.sessionsMail[m.sender]) {
      return m.reply(`Email sementara masih aktif:\n${conn.sessionsMail[m.sender].email}`)
    }
    const data = await lixeyApi('/api/tools/tempmail-create', {}, { method: 'POST' })
    const result = unwrap(data) || {}
    if (!result.email || !result.token) throw 'Gagal membuat email sementara.'
    conn.sessionsMail[m.sender] = { email: result.email, token: result.token, createdAt: Date.now() }
    return m.reply(`Temp mail:\n${result.email}\nCek dengan ${usedPrefix}cekmail`)
  }
  const sess = conn.sessionsMail[m.sender]
  if (!sess) throw `Belum ada temp mail. Ketik ${usedPrefix}tempmail`
  const data = await lixeyApi('/api/tools/tempmail-inbox', { token: sess.token })
  const result = unwrap(data)
  const list = Array.isArray(result) ? result : (result?.messages || result?.inbox || [])
  if (!list.length) return m.reply(`Belum ada pesan di ${sess.email}`)
  const teks = list.slice(0, 8).map((msg, i) => `${i+1}. ${msg.subject || msg.s || '-'}\nDari: ${msg.from || msg.sf || '-'}\n${msg.text || msg.body || ''}`).join('\n\n')
  await m.reply(teks)
}
handler.command = ['tempmail', 'cekmail', 'checkmail']
handler.tags = ['tools']
handler.help = ['tempmail', 'cekmail']
handler.limit = 5
export default handler
