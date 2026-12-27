let handler = async (m, { command }) => {
  const chat = global.db.data.chats[m.chat] || {}
  if (/ceksewa|infosewa/i.test(command)) {
    if (!m.isGroup) throw 'Cek sewa hanya di grup.'
    if (!chat.expired) return m.reply('Grup ini tidak dalam masa sewa, atau sewa permanen.')
    return m.reply(`Sewa grup sampai: ${new Date(chat.expired).toLocaleString('id-ID')}`)
  }
  if (/cancelsewa/i.test(command)) return m.reply('Pembatalan sewa dilakukan owner.')
  const owner = global.numberowner || (global.owner && global.owner[0]) || ''
  return m.reply(`Untuk sewa bot, hubungi owner ${global.nameowner || 'Owner'}${owner ? ` (${owner})` : ''}.${global.sewaGroupLink ? `\nGrup: ${global.sewaGroupLink}` : ''}`)
}
handler.help = ['sewabot', 'ceksewa', 'cancelsewa', 'infosewa']
handler.tags = ['info']
handler.command = /^(sewabot|ceksewa|cancelsewa|infosewa)$/i
export default handler
