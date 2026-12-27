let handler = async (m) => {
  throw 'Fitur ini belum punya padanan di API Lixey.'
}
handler.help = ['detaildosen <id>']
handler.tags = ['tools']
handler.command = /^(detaildosen|pddiktidosendetail)$/
export default handler
