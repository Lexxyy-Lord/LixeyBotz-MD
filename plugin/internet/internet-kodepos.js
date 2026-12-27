let handler = async (m) => {
  throw 'Fitur ini belum punya padanan di API Lixey.'
}

handler.help = ['kodepos']
handler.tags = ['internet']
handler.command = /^(kodepos)$/
handler.limit = 5
export default handler
