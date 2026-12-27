let handler = async (m) => {
  const owner = global.numberowner || (global.owner && global.owner[0]) || ''
  const lines = [
    '*DONASI LIXEYBOTZ*',
    `Owner: ${global.nameowner || 'Owner'}`,
    owner ? `Kontak: ${owner}` : 'Isi nomor owner di config.js',
    global.qris ? `QRIS: ${global.qris}` : 'QRIS belum diatur di config.js',
    global.mail ? `Email: ${global.mail}` : '',
  ].filter(Boolean)
  await m.reply(lines.join('\n'))
}
handler.help = ['donasi']
handler.tags = ['tools']
handler.command = /^(donasi|cekdonasi|canceldonasi)$/i
export default handler
