let handler = async (m, { conn, command }) => {
    if (!m.quoted) throw 'Reply pesan yang ingin dihapus';
    try {
        let res = m.message.extendedTextMessage.contextInfo;
        let deleteMsg = { delete: { remoteJid: m.chat, fromMe: false } };
        if (res.participant) {
            deleteMsg.delete.id = res.stanzaId;
            deleteMsg.delete.participant = res.participant;
        } else {
            deleteMsg.delete.id = res.stanzaId;
        }
        return conn.sendMessage(m.chat, deleteMsg);
    } catch {
        const key = m.quoted?.vM?.key || m.quoted?.key || (m.quoted?.id ? { remoteJid: m.chat, id: m.quoted.id, participant: m.quoted.sender, fromMe: false } : null)
        if (!key) throw 'Pesan yang dibalas tidak bisa dihapus.'
        return conn.sendMessage(m.chat, { delete: key });
    }
};
handler.help = ['del', 'delete'];
handler.tags = ['tools'];
handler.admin = true;
handler.botAdmin = true;
handler.group = true;
handler.command = ['del', 'delete', 'unsend'];

export default handler;
