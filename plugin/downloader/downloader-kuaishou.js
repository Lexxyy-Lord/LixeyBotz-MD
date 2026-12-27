let handler = async (m) => {
  throw 'Fitur ini belum punya padanan di API Lixey.'
}
handler.help = ['kuaishou <url>']
handler.tags = ['downloader']
handler.command = /^(kuaishou|kuaishoudl|ksdl)$/
export default handler
