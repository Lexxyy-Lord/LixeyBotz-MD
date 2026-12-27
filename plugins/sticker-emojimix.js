let handler = async (m) => {
  throw 'Fitur ini belum punya padanan di API Lixey.'
}
handler.help = ['emojimix']
handler.tags = ['sticker']
handler.command = /^(emojimix)$/
export default handler
