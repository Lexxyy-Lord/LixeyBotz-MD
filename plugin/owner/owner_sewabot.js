function parseDays(text) {
  const n = parseInt(String(text || '').replace(/[^0-9]/g, ''), 10)
  return Number.isFinite(n) && n > 0 ? n : 0
}
let handler = async (m, { conn, command, text, args }) => {
  if (/listsewa/i.test(command)) {
    const rows = Object.entries(global.db.data.chats || {}).filter(([, c]) => c && c.expired).map(([id, c]) => `${id} | ${new Date(c.expired).toLocaleString('id-ID')}`)
    return m.reply(rows.length ? rows.join('\n') : 'Tidak ada grup sewa.')
  }
  if (/forcetrx|forceprem/i.test(command)) return m.reply('Tidak ada payment gateway. Pakai addprem / addsewa.')
  const [gidRaw, durRaw] = String(text || '').split('|')
  const gid = (gidRaw || '').includes('@g.us') ? gidRaw.trim() : (m.isGroup ? m.chat : '')
  if (!gid) throw 'Masukkan ID grup atau pakai perintah di dalam grup.\nContoh: addsewa 30'
  global.db.data.chats[gid] = global.db.data.chats[gid] || {}
  if (/delsewa/i.test(command)) {
    global.db.data.chats[gid].expired = 0
    if (/out/i.test(durRaw || '')) await conn.groupLeave(gid).catch(() => {})
    return m.reply('Sewa grup dihapus.')
  }
  const days = parseDays(durRaw || text || args[0])
  if (!days) throw 'Masukkan durasi hari. Contoh: addsewa 30'
  global.db.data.chats[gid].expired = Date.now() + days * 86400000
  return m.reply(`Sewa ${gid} selama ${days} hari.`)
}
handler.help = ['addsewa <hari>', 'delsewa', 'setsewa <hari>', 'listsewa']
handler.tags = ['owner']
handler.command = /^(addsewa|delsewa|setsewa|listsewa|forcetrx|forceprem)$/i
handler.rowner = true
export default handler
