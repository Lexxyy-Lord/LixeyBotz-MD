import { getLimitHarian, isPremiumUser } from '../../lib/premium.js'

let handler = async (m, { usedPrefix }) => {
    let who
    if (m.isGroup) who = m.mentionedJid[0] ? m.mentionedJid[0] : m.sender
    else who = m.sender
    const user = global.db.data.users[who] || {}
    if (isPremiumUser(who, user)) {
        return m.reply(`@${String(who).split('@')[0]} premium: limit tidak dipakai.`)
    }
    return m.reply(`Sisa limit @${String(who).split('@')[0]}: *${user.limit ?? 0}*\nReset harian: *${getLimitHarian()}* pukul 00.00 WIB\nPremium tanpa limit: *${usedPrefix}buyprem*`)
}
handler.help = ['limit [@user]']
handler.tags = ['xp']
handler.command = /^(limit)$/i
export default handler
