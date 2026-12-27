let handler = async (m) => {
  throw 'Fitur ini belum punya padanan di API Lixey.'
}
handler.help = ['krakendownload']
handler.tags = ['downloader']
handler.command = /^(krakendl|krakendownload)$/
export default handler
