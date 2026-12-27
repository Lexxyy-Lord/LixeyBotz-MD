let handler = async () => {
  throw 'Fitur DNS lookup belum punya padanan di API Lixey.'
}
handler.command = ['dnslookup', 'hackertarget', 'lookup', 'dns']
handler.help = ['dnslookup']
handler.tags = ['tools']
export default handler
