let handler = async (m, { conn }) => {
conn.reply(m.chat, global.gc || 'Link grup belum diatur.', m) 
}
handler.help = ['gcbot']
handler.tags = ['main']
handler.command = /^(gcbot)$/i

export default handler
