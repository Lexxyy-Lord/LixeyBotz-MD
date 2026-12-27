import { kirimSistem } from '../../lib/systemMsg.js'
let handler = async (m, { conn }) => {
  await kirimSistem(conn, m.chat, 'infobot', '🤖 INFO BOT',
    'Bot      : LixeyBotz\nBase     : LixeyBotz WhatsApp Bot\nProvider : Lixey API\nWebsite  : api.lixey.app\n\nSemua fitur API memakai Lixey API.\nMau bikin bot sendiri?\nAmbil API key di api.lixey.app, pasang di config, langsung jalan.', '', m)
}
handler.help = ['infobot']
handler.tags = ['main']
handler.command = /^(infobot|info-bot)$/i
export default handler
