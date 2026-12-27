let handler = async (m) => {
  throw 'Fitur ini belum punya padanan di API Lixey.'
}
handler.help = ['descprodi <id>']
handler.tags = ['tools']
handler.command = /^(descprodi|pddiktiprodidesc|deskripsiprodi|profilprodi)$/
export default handler
