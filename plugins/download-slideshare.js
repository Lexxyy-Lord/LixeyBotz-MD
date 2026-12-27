let handler = async (m) => {
  throw 'Fitur ini belum punya padanan di API Lixey.'
}
handler.help = ['slideshare']
handler.tags = ['downloader']
handler.command = /^(slideshare|dlslideshare|slidesdl)$/
export default handler
