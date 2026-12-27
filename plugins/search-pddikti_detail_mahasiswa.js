let handler = async (m) => {
  throw 'Fitur ini belum punya padanan di API Lixey.'
}
handler.help = ['detailmhs <id>']
handler.tags = ['tools']
handler.command = /^(detailmhs|pddiktidetail)$/
export default handler
