let handler = async (m) => {
  throw 'Fitur ini belum punya padanan di API Lixey.'
}
handler.help = ['pddikti <nim/nama>']
handler.tags = ['tools']
handler.command = /^(pddikti|pddiktimahasiswa|cekmhs)$/
export default handler
