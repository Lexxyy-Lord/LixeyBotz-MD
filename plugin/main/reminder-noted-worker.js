let handler = async (m) => {
  throw 'Fitur ini belum punya padanan di API Lixey.'
}
handler.help = ['cmd']
handler.tags = ['main']
handler.command = /^reminder\-noted\-worker$/i
export default handler
