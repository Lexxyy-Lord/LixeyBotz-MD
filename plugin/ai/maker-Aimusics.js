let handler = async (m) => {
  throw 'Fitur ini belum punya padanan di API Lixey.'
}
handler.help = ['aimusic', 'musicgen', 'sunoai']
handler.tags = ['ai']
handler.command = /^(aimusic|musicgen|sunoai)$/i
export default handler
