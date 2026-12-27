import os from 'os'
let handler = async (m) => {
  const teks = [
    '*SERVER BOT*',
    `Hostname: ${os.hostname()}`,
    `Platform: ${os.type()} ${os.release()}`,
    `Arch: ${os.arch()}`,
    `RAM: ${(os.totalmem()/1024/1024/1024).toFixed(2)} GB`,
    `Uptime: ${Math.floor(os.uptime()/60)} menit`,
  ].join('\n')
  await m.reply(teks)
}
handler.help = ['server']
handler.tags = ['info']
handler.command = /^(server|infoserver)$/i
export default handler
