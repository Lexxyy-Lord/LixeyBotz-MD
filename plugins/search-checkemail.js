let handler = async (m) => {
  throw 'Fitur ini belum punya padanan di API Lixey.'
}
handler.help = ['checkemail <email1, email2>']
handler.tags = ['tools']
handler.command = /^(checkemail|cekemail|emailcheck)$/
export default handler
