let handler = async () => {
  throw 'Fitur ini belum punya padanan di API Lixey.'
}
handler.help = ['ampremium']
handler.tags = ['tools']
handler.command = /^(ammagiclink|ampremium|amverify)$/i
export default handler
