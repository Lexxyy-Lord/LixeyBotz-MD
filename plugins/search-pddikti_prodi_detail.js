let handler = async (m) => {
  throw 'Fitur ini belum punya padanan di API Lixey.'
}
handler.help = ['detailprodi <id>']
handler.tags = ['tools']
handler.command = /^(detailprodi|pddiktiprodidetail)$/
export default handler
