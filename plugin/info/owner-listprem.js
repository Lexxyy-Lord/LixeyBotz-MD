import { formatDuration, isOwnerNumber, isPremNumber, isPremiumUser } from '../../lib/premium.js'

let handler = async (m, { conn, usedPrefix }) => {
  const users = global.db.data.users || {}
  const now = Date.now()
  const rows = []
  const seen = new Set()

  for (const number of [...(global.owner || []), ...(global.prems || [])]) {
    const n = String(Array.isArray(number) ? number[0] : number).replace(/[^0-9]/g, '')
    if (!n || seen.has(n)) continue
    seen.add(n)
    rows.push(`◦ @${n} — permanen (config)`)
  }

  for (const [jid, user] of Object.entries(users)) {
    if (!user || !isPremiumUser(jid, user, now)) continue
    if (isOwnerNumber(jid) || isPremNumber(jid)) continue
    const n = jid.replace(/@.+/, '')
    if (seen.has(n)) continue
    seen.add(n)
    const until = Number(user.premiumTime) || 0
    const sisa = until > now ? formatDuration(until - now) : 'permanen'
    rows.push(`◦ @${n} — ${sisa}`)
  }

  const text = [
    `*DAFTAR PREMIUM*`,
    `Total: ${rows.length} user`,
    '',
    rows.length ? rows.join('\n') : 'Belum ada user premium.',
    '',
    `Tambah: ${usedPrefix}addprem nomor|hari`,
    `Hapus: ${usedPrefix}delprem nomor`,
  ].join('\n')

  return conn.reply(m.chat, text, m, { mentions: conn.parseMention(text) })
}

handler.help = ['listprem']
handler.tags = ['owner']
handler.command = /^(listpremium|premiumlist|listprem|premlist)$/i
handler.owner = true
export default handler
