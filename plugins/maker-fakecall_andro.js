let handler = async (m) => {
  throw 'Fitur ini belum punya padanan di API Lixey.'
}
handler.help = ['fakecallandro <nama|durasi>']
handler.tags = ['maker']
handler.command = /^(fakecallandro)$/
export default handler
