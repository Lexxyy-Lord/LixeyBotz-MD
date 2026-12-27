let handler = async (m) => {
  await m.reply('https://api.lixey.app')
}
handler.help = ['web']
handler.tags = ['main']
handler.command = /^(web)$/i
export default handler
