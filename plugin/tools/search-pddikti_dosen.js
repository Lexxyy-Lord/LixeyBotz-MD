let handler = async (m) => {
  throw 'Fitur ini belum punya padanan di API Lixey.'
}
handler.help = ['pddiktidosen <nama>']
handler.tags = ['tools']
handler.command = /^(pddiktidosen|cekdosen)$/
export default handler
