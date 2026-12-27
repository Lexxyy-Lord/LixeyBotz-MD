let handler = async (m) => {
  throw 'Fitur ini belum punya padanan di API Lixey.'
}
handler.help = ['biayaprodi <id>']
handler.tags = ['tools']
handler.command = /^(biayaprodi|pddiktibiaya|biayakuliah)$/
export default handler
