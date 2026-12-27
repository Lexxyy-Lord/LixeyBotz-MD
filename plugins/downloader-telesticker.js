let handler = async (m) => {
  throw 'Fitur ini belum punya padanan di API Lixey.'
}
handler.help = ['telesticker']
handler.tags = ['downloader']
handler.command = /^(telestick|stele)$/
export default handler
