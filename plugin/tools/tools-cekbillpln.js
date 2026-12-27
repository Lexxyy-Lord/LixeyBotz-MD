let handler = async (m) => {
  throw 'Fitur ini belum punya padanan di API Lixey.'
}
handler.help = ['cekbillpln', 'tagihanpln', 'pln']
handler.tags = ['tools']
handler.command = handler.help = ['cekbillpln', 'tagihanpln', 'pln']
export default handler
