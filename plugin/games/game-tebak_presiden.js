import { lixeyGame } from '../../lib/lixeyApi.js'

let timeout = 100000
let poin = 10000

function normalize(json) {
  const soal = json.soal || json.pertanyaan || json.question || json.deskripsi || json.title || json.name || ''
  const jawaban = json.jawaban || json.name || json.title || (Array.isArray(json.options) ? json.options[json.answerIndex] : '') || ''
  const img = json.img || json.gambar || json.image || json.url || ''
  let pilihan = json.pilihan || json.options || null
  if (!pilihan && jawaban) {
    const pool = ['Jakarta', 'Bandung', 'Surabaya', 'Medan', 'Semarang', 'Makassar', 'Yogyakarta', 'Palembang']
    pilihan = [jawaban, ...pool.filter(x => x.toLowerCase() !== String(jawaban).toLowerCase())].slice(0, 4)
    pilihan.sort(() => Math.random() - 0.5)
  }
  return { ...json, soal, pertanyaan: soal, jawaban, img, gambar: img, pilihan, deskripsi: json.deskripsi || soal }
}

let handler = async (m, { conn, usedPrefix }) => {
  conn.tebakpresiden = conn.tebakpresiden || {}
  const id = m.chat
  if (id in conn.tebakpresiden) {
    await conn.reply(m.chat, 'Masih ada soal belum terjawab di chat ini', conn.tebakpresiden[id][0])
    return
  }
  const raw = await lixeyGame('/api/games/siapakahaku')
  const json = normalize(raw)
  if (!json.jawaban) throw 'Format soal dari API tidak valid.'
  let caption = `TEBAK PRESIDEN\n\n${json.soal}\n`
  if (false) {
    caption += '\n' + json.pilihan.map((p, i) => `${'ABCD'[i]}. ${p}`).join('\n')
    caption += `\n\nBalas pesan ini dengan A/B/C/D.\nTimeout ${timeout/1000} detik`
  } else {
    caption += `\n┌─⊷ *SOAL*\n▢ Timeout *${(timeout / 1000).toFixed(2)} detik*\n▢ Ketik ${usedPrefix}pra untuk bantuan\n▢ Bonus: ${poin} money\n▢ *Balas soal ini untuk menjawab*\n└──────────────`
  }
  const sent = json.img
    ? await conn.sendMessage(m.chat, { image: { url: json.img }, caption }, { quoted: m })
    : await conn.reply(m.chat, caption, m)
  conn.tebakpresiden[id] = [
    sent,
    json,
    poin,
    setTimeout(() => {
      if (conn.tebakpresiden[id]) {
        conn.reply(m.chat, `Waktu habis!\nJawabannya adalah *${json.jawaban}*`, conn.tebakpresiden[id][0])
        delete conn.tebakpresiden[id]
      }
    }, timeout)
  ]
}

handler.help = ['tebakpresiden']
handler.tags = ['game']
handler.command = /^tebakpresiden/
handler.group = true
handler.limit = 5
export default handler
