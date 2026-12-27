let handler = async (m) => {
  throw 'Fitur ini belum punya padanan di API Lixey.'
}
handler.help = ['hitungmundur']
handler.tags = ['tools']
handler.command = /^(hitungmundur)$/
export default handler
