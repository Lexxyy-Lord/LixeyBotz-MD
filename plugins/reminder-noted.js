let handler = async (m) => {
  throw 'Fitur ini belum punya padanan di API Lixey.'
}
handler.help = ['reminder']
handler.tags = ['group']
handler.command = /^reminder$/
export default handler
