let handler = async (m, { conn }) => {
    conn.tebakemoji = conn.tebakemoji ? conn.tebakemoji : {}
    let id = m.chat
    if (!(id in conn.tebakemoji)) throw "Belum ada soal di chat ini!";
    let json = conn.tebakemoji[id][1]
    conn.reply(m.chat, '```' + json.jawaban.replace(/[AIUEOaiueo]/ig, '_') + '```', m)
}
handler.command = /^hemo$/i

handler.limit = true

handler.help = ['hemo']
handler.tags = ['game']
export default handler

//