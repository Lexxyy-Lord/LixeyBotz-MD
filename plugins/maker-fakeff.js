let handler = async (m) => {
  throw 'Fitur ini belum punya padanan di API Lixey.'
}
handler.help = ['fakeff <username|lobby>']
handler.tags = ['maker']
handler.command = /^(fakeff)$/
export default handler
