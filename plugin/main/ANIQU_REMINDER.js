let handler = async (m) => {
  throw 'Fitur ini belum punya padanan di API Lixey.'
}
handler.help = ['cmd']
handler.tags = ['main']
handler.command = /^ANIQU_REMINDER$/i
export default handler
