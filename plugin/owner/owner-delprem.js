import { isOwnerNumber, isPremNumber } from '../../lib/premium.js'

let handler = async (m, { conn, text, usedPrefix }) => {
  const no = (number) => String(number || '').replace(/\s/g, '').replace(/[@+-]/g, '').replace(/[^0-9]/g, '')

  let who = ''
  if (m.mentionedJid && m.mentionedJid.length > 0) who = m.mentionedJid[0]
  else if (text) {
    const cleaned = no(text)
    if (cleaned) who = cleaned + '@s.whatsapp.net'
  }

  if (!who) {
    return conn.reply(m.chat, `Tag atau ketik nomor.\n\n*Contoh:*\n${usedPrefix}delprem @user\n${usedPrefix}delprem 628xxxxxxxxxx`, m)
  }

  if (who.endsWith('@lid')) who = conn.getJid?.(who) || who

  if (isOwnerNumber(who) || isPremNumber(who)) {
    return conn.reply(m.chat, 'Nomor ini premium permanen dari config.js. Hapus dari global.owner atau global.prems jika ingin mencabut.', m)
  }

  if (!global.db.data.users[who]) {
    return conn.reply(m.chat, `User ${who.split('@')[0]} tidak ditemukan di database.`, m)
  }

  global.db.data.users[who].premium = false
  global.db.data.users[who].premiumTime = 0

  await conn.reply(m.chat, `Akses premium *@${who.split('@')[0]}* sudah dihapus. User kembali ke akun gratis.`, m, {
    mentions: [who],
  })
}

handler.help = ['delprem @tag', 'unprem @tag']
handler.tags = ['owner']
handler.command = /^(unprem|delprem)$/i
handler.owner = true

export default handler
