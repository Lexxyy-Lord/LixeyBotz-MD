let handler = async (m) => {
  throw 'Fitur ini belum punya padanan di API Lixey.'
}
handler.help = ['xiaohongshu', 'rednote']
handler.tags = ['downloader']
handler.command = /^(xiaohongshu|xhs|xhsdl|rednote)$/
export default handler
