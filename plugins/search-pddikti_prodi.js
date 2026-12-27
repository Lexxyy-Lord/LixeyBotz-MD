let handler = async (m) => {
  throw 'Fitur ini belum punya padanan di API Lixey.'
}
handler.help = ['pddiktiprodi <nama>']
handler.tags = ['tools']
handler.command = /^(pddiktiprodi|cekprodi)$/
export default handler
