let handler = async (m) => {
  throw 'Fitur ini belum punya padanan di API Lixey.'
}
handler.help = ['fakedana <nominal>']
handler.tags = ['maker']
handler.command = /^(fakedana)$/
export default handler
