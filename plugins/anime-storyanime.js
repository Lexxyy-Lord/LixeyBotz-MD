let handler = async (m) => {
  throw 'Fitur ini belum punya padanan di API Lixey.'
}
handler.help = ['storyanime']
handler.tags = ['downloader']
handler.command = /^(storyanime)$/
export default handler
