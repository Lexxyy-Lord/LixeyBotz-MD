let handler = async (m) => {
  throw 'Fitur ini belum punya padanan di API Lixey.'
}
handler.help = ['statprodi <id>']
handler.tags = ['tools']
handler.command = /^(statprodi|pddiktiprodistat|statistikprodi)$/
export default handler
