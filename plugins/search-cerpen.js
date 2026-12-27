let handler = async (m) => {
  throw 'Fitur ini belum punya padanan di API Lixey.'
}

handler.help = ['cerpen']
handler.tags = ['search']
handler.command = /^(cerpen)$/i
handler.limit = 5
export default handler
