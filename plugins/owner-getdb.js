let handler = async (m, { conn }) => {
    await m.reply('Tunggu Sebentar, Sedang mengambil file Database')
    if (!global.db?.data) throw 'Database belum siap.'
    const sesi = Buffer.from(JSON.stringify(global.db.data, null, 2))
    return await conn.sendMessage(m.chat, { document: sesi, mimetype: 'application/json', fileName: 'database.json' }, { quoted: m })
}
handler.help = ['getdb']
handler.tags = ['owner']
handler.command = /^(getdb)$/i

handler.rowner = true

export default handler
