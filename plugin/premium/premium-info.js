import { buyPremText, getLimitHarian, isPremiumUser, premiumStatusText } from '../../lib/premium.js'

function premiumCommands() {
  const rows = []
  const seen = new Set()
  for (const plugin of Object.values(global.plugins || {})) {
    if (!plugin || plugin.disabled || !plugin.premium || !plugin.help) continue
    const helps = Array.isArray(plugin.help) ? plugin.help : [plugin.help]
    for (const help of helps) {
      const label = String(help || '').trim()
      if (!label || seen.has(label)) continue
      seen.add(label)
      rows.push(label)
    }
  }
  return rows.sort((a, b) => a.localeCompare(b))
}

let handler = async (m, { usedPrefix }) => {
  const user = global.db.data.users[m.sender] || {}
  const cmds = premiumCommands()
  const list = cmds.length
    ? cmds.map((cmd) => `◦ ${usedPrefix}${cmd} (Ⓟ)`).join('\n')
    : 'Belum ada command premium yang termuat.'
  const text = [
    '*MENU PREMIUM*',
    '',
    premiumStatusText(m.sender, user),
    `Sisa limit: *${isPremiumUser(m.sender, user) ? 'tanpa limit' : (user.limit ?? 0)}*`,
    '',
    '*Keuntungan premium*',
    '• Tanpa limit harian',
    '• Semua plugin API, termasuk kelas Pro, Premium, dan VIP',
    '• Fitur NSFW',
    '',
    `User gratis mendapat *${getLimitHarian()}* limit per hari. Endpoint Free/Basic memotong limit sesuai poin katalog (5/10).`,
    '',
    '*Command premium*',
    list,
    '',
    buyPremText(usedPrefix),
  ].join('\n')
  await m.reply(text)
}

handler.help = ['premium', 'premmenu']
handler.tags = ['premium', 'info']
handler.command = /^(premium|premmenu|menupremium)$/i
export default handler
