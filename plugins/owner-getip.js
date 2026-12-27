let handler = async (m) => {
  const res = await fetch('https://api.ipify.org?format=json')
  const data = await res.json()
  await m.reply(`IP server: ${data.ip || '-'}`)
}
handler.help = ['getip']
handler.tags = ['owner']
handler.command = /^(getip)$/i
handler.rowner = true
export default handler
