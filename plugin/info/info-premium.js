import {
  buyPremText,
  isPremiumUser,
  premiumStatusText,
} from '../../lib/premium.js'

let handler = async (m, { command, usedPrefix }) => {
  const user = global.db.data.users[m.sender] || {}
  if (/cekprem/i.test(command)) {
    const aktif = isPremiumUser(m.sender, user)
    const sisa = aktif ? 'tanpa limit' : String(user.limit ?? 0)
    return m.reply(`${premiumStatusText(m.sender, user)}\nSisa limit: *${sisa}*`)
  }
  if (/cancelprem/i.test(command)) {
    return m.reply('Pembelian premium dilakukan manual. Hubungi owner untuk membatalkan.')
  }
  return m.reply(buyPremText(usedPrefix))
}

handler.help = ['buyprem', 'cekprem', 'cancelprem']
handler.tags = ['info', 'premium']
handler.command = /^(buyprem|cekprem|cancelprem)$/i
export default handler
