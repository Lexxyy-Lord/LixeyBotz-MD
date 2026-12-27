import { lixeyApi, unwrap } from '../../lib/lixeyApi.js'

let handler = async (m, { text, usedPrefix, command }) => {
  await m.reply(global.wait)
  if (!text) {
    const data = await lixeyApi('/api/islamic/quran', {})
    const result = unwrap(data)
    const list = Array.isArray(result) ? result : (result?.data || result?.surah || [])
    if (!Array.isArray(list) || !list.length) {
      await m.reply(typeof result === 'string' ? result : JSON.stringify(result, null, 2).slice(0, 3000))
      return
    }
    const lines = list.slice(0, 114).map((s, i) => `${s.number || s.no || i + 1}. ${s.name || s.nama || s.latin || s.title || '-'}`)
    await m.reply(`*Daftar Surah*\n\n${lines.join('\n')}\n\nBaca: ${usedPrefix + command} 1`)
    return
  }
  const data = await lixeyApi('/api/islamic/quransearch', { keyword: text, limit: 10 })
  const result = unwrap(data)
  if (typeof result === 'string') return m.reply(result)
  await m.reply(JSON.stringify(result, null, 2).slice(0, 3500))
}

handler.help = ['surah [nomor/nama]']
handler.tags = ['islamic']
handler.command = /^(surah|quran)$/i
handler.limit = 5
export default handler
