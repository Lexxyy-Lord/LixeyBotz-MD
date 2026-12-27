let handler = async (m) => {
  throw 'Fitur ini belum punya padanan di API Lixey.'
}
handler.help = ['scribd']
handler.tags = ['downloader']
handler.command = /^(scribd|scribddl|dlscribd)$/
export default handler
