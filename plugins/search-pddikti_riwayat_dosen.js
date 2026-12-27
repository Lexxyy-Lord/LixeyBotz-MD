let handler = async (m) => {
  throw 'Fitur ini belum punya padanan di API Lixey.'
}
handler.help = ['riwayatdosen <id>']
handler.tags = ['tools']
handler.command = /^(riwayatdosen|pddiktiriwayat|mengajardosen)$/
export default handler
