import { getJadwalSholat } from '../../lib/lixeyJadwal.js'

let timers = []

async function getPrayerTimesAndSetReminders() {
  try {
    const { timings } = await getJadwalSholat('jakarta')
    console.log(`[JADWAL SHOLAT] Jakarta Subuh ${timings.Subuh} Dzuhur ${timings.Dzuhur} Ashar ${timings.Ashar} Maghrib ${timings.Maghrib} Isya ${timings.Isya}`)
    setPrayerTimers(timings)
  } catch (error) {
    console.error(`[JADWAL SHOLAT] Gagal mengambil data: ${error.message || error}`)
  }
}

function setPrayerTimers(jadwal) {
  for (const t of timers) clearTimeout(t)
  timers = []
  const now = new Date()
  const list = [
    { name: 'Subuh', time: jadwal.Subuh }, { name: 'Dzuhur', time: jadwal.Dzuhur },
    { name: 'Ashar', time: jadwal.Ashar }, { name: 'Maghrib', time: jadwal.Maghrib },
    { name: 'Isya', time: jadwal.Isya },
  ]
  for (const prayer of list) {
    const [h, min] = String(prayer.time || '').split(':').map(Number)
    if (isNaN(h) || isNaN(min)) continue
    const at = new Date(now.getFullYear(), now.getMonth(), now.getDate(), h, min)
    const diff = at.getTime() - now.getTime()
    if (diff > 0) timers.push(setTimeout(() => sendPrayerReminderToGroups(prayer.name, prayer.time), diff))
  }
}

async function sendPrayerReminderToGroups(prayerName, prayerTime) {
  const chats = global.db?.data?.chats || {}
  for (const chatId of Object.keys(chats)) {
    if (!chats[chatId]?.notifsholat) continue
    try {
      await global.conn.sendMessage(chatId, {
        text: `*PENGINGAT SHOLAT*\n\nWaktu Sholat ${prayerName} telah tiba.\nJam: ${prayerTime}`,
      })
    } catch {}
  }
}

getPrayerTimesAndSetReminders()
setInterval(getPrayerTimesAndSetReminders, 6 * 60 * 60 * 1000)

let handler = async (m) => m
handler.help = []
handler.tags = []
export default handler
