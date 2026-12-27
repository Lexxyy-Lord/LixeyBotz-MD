let handler = async (m) => {
  throw 'Fitur ini belum punya padanan di API Lixey.'
}
handler.help = ['cekewallet']
handler.tags = ['tools']
handler.command = /^(cekewallet|cekwallet|saldoewallet)$/i
export default handler
