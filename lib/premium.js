// Aturan premium dan limit LixeyBotz.
// Field config.js bersifat opsional: bila panel belum punya field baru, pakai default di bawah.

export const DEFAULT_LIMIT_AWAL = 50
export const DEFAULT_LIMIT_HARIAN = 50
export const DEFAULT_HARGA_PREM = [
  { nama: '1 Hari', hari: 1, harga: 2000 },
  { nama: '7 Hari', hari: 7, harga: 10000 },
  { nama: '30 Hari', hari: 30, harga: 25000 },
  { nama: 'Permanen', hari: 0, harga: 50000 },
]

const PREMIUM_CLASSES = new Set(['pro', 'premium', 'vip'])

export function digits(value) {
  return String(value || '').replace(/[^0-9]/g, '')
}

function numberList(list) {
  return (Array.isArray(list) ? list : [])
    .map((item) => digits(Array.isArray(item) ? item[0] : item))
    .filter(Boolean)
}

export function getLimitAwal() {
  const n = Number(global.limitAwal ?? global.limitHarian ?? DEFAULT_LIMIT_AWAL)
  return Number.isFinite(n) && n > 0 ? Math.floor(n) : DEFAULT_LIMIT_AWAL
}

export function getLimitHarian() {
  const n = Number(global.limitHarian ?? global.limitAwal ?? DEFAULT_LIMIT_HARIAN)
  return Number.isFinite(n) && n > 0 ? Math.floor(n) : DEFAULT_LIMIT_HARIAN
}

export function getHargaPrem() {
  const list = Array.isArray(global.hargaPrem) ? global.hargaPrem : []
  const cleaned = list
    .map((item) => ({
      nama: String(item?.nama || item?.name || '').trim(),
      hari: Number(item?.hari ?? item?.days ?? 0),
      harga: Number(item?.harga ?? item?.price ?? 0),
    }))
    .filter((item) => item.nama && Number.isFinite(item.hari) && item.hari >= 0 && Number.isFinite(item.harga) && item.harga >= 0)
  return cleaned.length ? cleaned : DEFAULT_HARGA_PREM
}

export function formatRupiah(value) {
  return 'Rp' + Number(value || 0).toLocaleString('id-ID')
}

export function isOwnerNumber(jid) {
  const d = digits(jid)
  if (!d) return false
  const owners = [...numberList(global.owner), digits(global.numberowner)].filter(Boolean)
  return owners.includes(d)
}

export function isPremNumber(jid) {
  const d = digits(jid)
  if (!d) return false
  return numberList(global.prems).includes(d)
}

export function expirePremium(user, now = Date.now()) {
  if (!user || typeof user !== 'object') return false
  const until = Number(user.premiumTime) || 0
  if (until > 0 && now >= until) {
    user.premiumTime = 0
    user.premium = false
    return true
  }
  return false
}

export function isPremiumUser(jid, user, now = Date.now()) {
  if (isOwnerNumber(jid) || isPremNumber(jid)) return true
  if (!user || typeof user !== 'object') return false
  expirePremium(user, now)
  const until = Number(user.premiumTime) || 0
  if (until > now) return true
  if (user.premium && until === 0) return true
  return false
}

export function todayKey(now = new Date()) {
  const local = new Date(now.toLocaleString('en-US', { timeZone: 'Asia/Jakarta' }))
  const y = local.getFullYear()
  const m = String(local.getMonth() + 1).padStart(2, '0')
  const d = String(local.getDate()).padStart(2, '0')
  return `${y}-${m}-${d}`
}

export function applyDailyLimit(user, now = new Date()) {
  if (!user || typeof user !== 'object') return false
  const key = todayKey(now)
  if (user.limitDate === key) return false
  user.limit = getLimitHarian()
  user.limitDate = key
  return true
}

export function limitCost(plugin) {
  if (!plugin || plugin.limit === false || plugin.limit == null || plugin.limit === '') return 0
  if (plugin.limit === true) return 1
  const n = Number(plugin.limit)
  return Number.isFinite(n) && n > 0 ? n : 0
}

export function isPremiumClass(className) {
  return PREMIUM_CLASSES.has(String(className || '').trim().toLowerCase())
}

export function ownerContact() {
  const name = global.nameowner || 'Owner'
  const number = digits(global.numberowner || (global.owner && global.owner[0]) || '')
  return { name, number }
}

export function premiumDeniedMessage(usedPrefix = '.') {
  const { name, number } = ownerContact()
  return [
    'Perintah ini khusus member *Premium*.',
    '',
    'User gratis hanya bisa memakai endpoint kelas Free/Basic selama limit harian masih ada.',
    'Endpoint kelas Pro ke atas dan fitur NSFW khusus premium.',
    '',
    `Cara beli: ketik *${usedPrefix}buyprem* lalu hubungi ${name}${number ? ` (${number})` : ''}.`,
    `Cek status: *${usedPrefix}cekprem*`,
  ].join('\n')
}

export function limitDeniedMessage({ cost, remaining, usedPrefix = '.' } = {}) {
  const sisa = Math.max(0, Number(remaining) || 0)
  const biaya = Number(cost) || 0
  return [
    'Limit harian tidak cukup untuk perintah ini.',
    `Biaya perintah: *${biaya}* limit`,
    `Sisa limit: *${sisa}*`,
    '',
    `Limit user gratis direset setiap hari pukul 00.00 WIB menjadi *${getLimitHarian()}*.`,
    `Premium tanpa limit: ketik *${usedPrefix}buyprem*.`,
  ].join('\n')
}

export function gateCommand({ plugin, user, jid, isPrems, usedPrefix = '.' } = {}) {
  const premium = typeof isPrems === 'boolean' ? isPrems : isPremiumUser(jid, user)
  if (plugin?.premium && !premium) {
    return { ok: false, reason: 'premium', message: premiumDeniedMessage(usedPrefix) }
  }
  const cost = limitCost(plugin)
  if (!premium && cost > 0) {
    const remaining = Number(user?.limit) || 0
    if (remaining < cost) {
      return { ok: false, reason: 'limit', cost, remaining, message: limitDeniedMessage({ cost, remaining, usedPrefix }) }
    }
  }
  return { ok: true, premium, cost: premium ? 0 : cost }
}

export function deductLimit(user, cost, isPrems) {
  if (isPrems || !user || !cost) return 0
  const amount = Number(cost) || 0
  if (amount <= 0) return 0
  user.limit = Math.max(0, (Number(user.limit) || 0) - amount)
  return amount
}

export function formatDuration(ms) {
  const total = Math.max(0, Number(ms) || 0)
  const days = Math.floor(total / 86400000)
  const hours = Math.floor(total / 3600000) % 24
  const minutes = Math.floor(total / 60000) % 60
  return `${days} hari ${hours} jam ${minutes} menit`
}

export function premiumStatusText(jid, user, now = Date.now()) {
  if (isOwnerNumber(jid)) {
    return 'Status: *Premium permanen* (owner).'
  }
  if (isPremNumber(jid)) {
    return 'Status: *Premium permanen* (terdaftar di config.js).'
  }
  expirePremium(user, now)
  if (!isPremiumUser(jid, user, now)) {
    return 'Status: *Gratis*. Limit harian berlaku, endpoint Pro/NSFW terkunci.'
  }
  const until = Number(user?.premiumTime) || 0
  if (!until) return 'Status: *Premium permanen*.'
  return `Status: *Premium aktif*\nBerlaku sampai: ${new Date(until).toLocaleString('id-ID', { timeZone: 'Asia/Jakarta' })}\nSisa waktu: ${formatDuration(until - now)}`
}

export function buyPremText(usedPrefix = '.') {
  const { name, number } = ownerContact()
  const lines = [
    '*DAFTAR HARGA PREMIUM*',
    '',
    ...getHargaPrem().map((item, i) => {
      const durasi = item.hari > 0 ? `${item.hari} hari` : 'permanen'
      return `${i + 1}. ${item.nama} — ${formatRupiah(item.harga)} (${durasi})`
    }),
    '',
    '*Keuntungan premium*',
    '• Tanpa limit harian',
    '• Akses semua plugin, termasuk endpoint Pro/Premium/VIP',
    '• Akses fitur NSFW',
    '',
    '*Cara beli*',
    `Hubungi owner ${name}${number ? `\nNomor: ${number}` : ''}`,
    'Setelah transfer, owner akan mengaktifkan premium di nomor kamu.',
    '',
    `Cek status: *${usedPrefix}cekprem*`,
  ]
  return lines.join('\n')
}
