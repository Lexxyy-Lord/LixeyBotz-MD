import { formatDuration, isOwnerNumber, isPremNumber } from '../../lib/premium.js'

let handler = async (m, { conn, text, usedPrefix }) => {
  let who
  if (m.isGroup) {
    if (!m.mentionedJid?.[0] && !String(text || '').includes('|') && !/perm|permanen/i.test(text || '')) {
      return conn.reply(m.chat, `Tag orangnya atau ketik nomor!\n\n*Contoh:*\n${usedPrefix}addprem @tag|30\n${usedPrefix}addprem 628xxxxxxxxxx|30\n${usedPrefix}addprem 628xxxxxxxxxx|perm`, m)
    }
    who = m.mentionedJid?.[0] || (String(text).split('|')[0].replace(/[^0-9]/g, '') + '@s.whatsapp.net')
  } else {
    if (!String(text || '').includes('|')) {
      return conn.reply(m.chat, `Format salah!\n\n*Contoh:*\n${usedPrefix}addprem 628xxxxxxxxxx|30\n${usedPrefix}addprem 628xxxxxxxxxx|perm`, m)
    }
    who = String(text).split('|')[0].replace(/[^0-9]/g, '') + '@s.whatsapp.net'
  }

  if (who?.endsWith('@lid')) who = conn.getJid?.(who) || who

  const rawDays = String(text || '').split('|')[1] || ''
  const permanent = /^(perm|permanen|0)$/i.test(rawDays.trim())
  const days = permanent ? 0 : parseInt(rawDays, 10)
  if (!permanent && (!days || days < 1)) {
    return conn.reply(m.chat, `Masukkan jumlah hari, atau *perm* untuk permanen.\n\n*Contoh:*\n${usedPrefix}addprem @tag|30\n${usedPrefix}addprem 628xxxxxxxxxx|perm`, m)
  }

  if (isOwnerNumber(who) || isPremNumber(who)) {
    return conn.reply(m.chat, `@${who.split('@')[0]} sudah premium permanen dari config.js.`, m, { mentions: [who] })
  }

  if (!global.db.data.users[who]) {
    global.db.data.users[who] = {
      exp: 0,
      limit: 0,
      lastclaim: 0,
      registered: false,
      name: await conn.getName(who),
      age: -1,
      regTime: -1,
      premium: false,
      premiumTime: 0,
      banned: false,
      level: 0,
      money: 0,
      pasangan: '',
      role: 'Newbie',
    }
  }

  const now = Date.now()
  const user = global.db.data.users[who]
  user.premium = true
  if (permanent) {
    user.premiumTime = 0
  } else {
    const base = Math.max(Number(user.premiumTime) || 0, now)
    user.premiumTime = base + 86400000 * days
  }

  const sisa = permanent ? 'permanen' : formatDuration(user.premiumTime - now)
  const nama = `@${who.split('@')[0]}`
  await conn.reply(m.chat, `*PREMIUM BERHASIL DITAMBAHKAN*\n\n${nama} sekarang menjadi user *Premium* ${permanent ? 'permanen' : `selama *${days} hari*`}.\nSisa premium: ${sisa}`, m, { mentions: [who] })
}

handler.help = ['addprem @tag|hari', 'addprem 628xxx|hari']
handler.tags = ['owner']
handler.command = /^(addprem|tambahprem)$/i
handler.owner = true

export default handler
