let handler = async (m) => {
  throw 'Fitur ini belum punya padanan di API Lixey.'
}
handler.help = ['fakecall <nama|durasi>']
handler.tags = ['maker']
handler.command = /^(fakecall(ios)?)$/
export default handler
