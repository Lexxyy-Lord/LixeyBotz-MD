import { lixeyApi } from '../../lib/lixeyApi.js'
import { deductLimit, isPremiumUser } from '../../lib/premium.js'
export default {
  before: async function (m) {
    const chat = global.db.data.chats[m.chat]
    if (!chat || !chat.autotranslate) return
    const text = m.text
    if (!text) return
    const user = global.db.data.users[m.sender]
    const premium = isPremiumUser(m.sender, user)
    const cost = 10
    if (!premium && (Number(user?.limit) || 0) < cost) return
    try {
      const data = await lixeyApi('/api/tools/translate', { text, target: 'id' })
      const translated = data?.data?.translated_text || data?.result?.translated_text || data?.result
      if (translated && translated !== text) {
        m.reply(`*Auto Translate*\n\n_${translated}_`)
        if (!premium && user) deductLimit(user, cost, false)
      }
    } catch {}
  }
}
