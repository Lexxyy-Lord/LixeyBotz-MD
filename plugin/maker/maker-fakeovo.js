let handler = async (m) => {
  throw 'Fitur ini belum punya padanan di API Lixey.'
}
handler.help = ['fakeovo <nominal>']
handler.tags = ['maker']
handler.command = /^(fakeovo)$/
export default handler
