import { getJadwalSholat } from '../../lib/lixeyJadwal.js'

let handler = async (m, { text, usedPrefix, command }) => {
  if (!text) throw `Gunakan contoh: ${usedPrefix}${command} semarang`
  const { city, province, date, timings } = await getJadwalSholat(text)
  const lines = Object.entries(timings).map(([name, time]) => `*${name}:* ${time}`).join('\n')
  await m.reply(`Jadwal Sholat *${city}*${province ? ' / ' + province : ''}\n${date}\n\n${lines}\n\n_${global.wm}_`)
}

handler.help = ['jadwalsholat <kota>', 'shalat <kota>']
handler.tags = ['islamic']
handler.command = /^(jadwalsholat|jadwalsolat|sholat|shalat)$/i
export default handler
