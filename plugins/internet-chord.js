let handler = async (m) => {
  throw 'Fitur ini belum punya padanan di API Lixey.'
}

handler.help = ['chord <judul lagu>']
handler.tags = ['internet']
handler.command = /^chord$/
handler.limit = 5

export default handler
