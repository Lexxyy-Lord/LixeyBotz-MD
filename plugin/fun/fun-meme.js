let handler = async (m) => {
  throw 'Fitur ini belum punya padanan di API Lixey.'
}

handler.help = ['meme']
handler.tags = ['fun']
handler.command = /^(meme)$/
handler.limit = 5

export default handler
