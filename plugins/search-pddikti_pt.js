let handler = async (m) => {
  throw 'Fitur ini belum punya padanan di API Lixey.'
}
handler.help = ['pddiktipt <nama>']
handler.tags = ['tools']
handler.command = /^(pddiktipt|cekpt|kampus|cekkampus)$/
export default handler
