import * as zapo from '../../lib/simple.js';


const qrisUrl = global.qris || 'https://cdn.filn.pp.ua/uploads/lixeybotzapi/41616.jpg'; 

const handler = async (message, { conn }) => {
  const { generateWAMessageContent, generateWAMessageFromContent, proto } = zapo;
    const replyMessage = `Metode Pembayaran:\n\nHubungi owner untuk pembayaran\n\nSilakan lakukan pembayaran dan kirim bukti pembayaran dengan caption ID Transaksi.`;
    await message.reply(replyMessage);

    const { imageMessage } = await generateWAMessageContent({
        image: { url: qrisUrl }
    }, {
        upload: conn.waUploadToServer
    });

    const msg = generateWAMessageFromContent(message.chat, {
        imageMessage: {
            ...imageMessage,
            caption: 'Scan QRIS untuk pembayaran'
        }
    }, { quoted: message });

    await conn.relayMessage(message.chat, msg.message, {
        messageId: msg.key.id
    });
};

handler.customPrefix = /^bayar$/i;
handler.command = new RegExp;
handler.help = ['store-betastore-bayar']
handler.tags = ['store']
export default handler;

// no copas code dari luar, logic pakai kepala
// bebas ubah karena open source
// 
// tutorial pakai ada di: https://youtu.be/P7K5ycatYJA