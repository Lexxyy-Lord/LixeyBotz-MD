<div align="center">

# 🔱 LixeyBotz — Bot WhatsApp Multi Device

### Bot WhatsApp MD siap pakai: Downloader, AI Chat, Sticker Maker, Tools, Game & Menu Premium

**Satu API key untuk semuanya** — semua fitur terhubung ke **[Lixey REST API](https://api.lixey.app)**,
REST API Indonesia dengan **989 endpoint** siap pakai untuk bot WhatsApp, Telegram, Discord, dan web.

[![Node.js](https://img.shields.io/badge/Node.js-%3E%3D22-339933?logo=node.js&logoColor=white)](https://nodejs.org)
[![WhatsApp Bot](https://img.shields.io/badge/WhatsApp-Bot%20MD-25D366?logo=whatsapp&logoColor=white)](https://api.lixey.app)
[![REST API](https://img.shields.io/badge/REST%20API-api.lixey.app-00b8a9)](https://api.lixey.app)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

[🌐 Website & API Key](https://api.lixey.app) •
[📚 Katalog Endpoint](https://api.lixey.app/docs) •
[💸 Harga Paket](https://api.lixey.app/pricing) •
[📊 Status Endpoint](https://api.lixey.app/status)

</div>

---

## Apa itu LixeyBotz?

**LixeyBotz** adalah **script bot WhatsApp Multi Device (MD)** berbahasa JavaScript (Node.js ESM)
yang siap di-deploy di panel Pterodactyl, VPS, maupun lokal. Download repo ini, isi nomor owner,
nomor bot, dan **API key Lixey** di `config.js`, lalu jalankan — bot langsung punya ratusan perintah
tanpa perlu mencari API satu per satu.

Semua fitur API diarahkan ke satu sumber: **[https://api.lixey.app](https://api.lixey.app)**.
Tidak ada API key pihak ketiga yang perlu diburu, tidak ada watermark sumber lain.

## ✨ Fitur Utama

| Kategori | Isi |
|---|---|
| 📥 **Downloader** | TikTok (video/foto/slide), YouTube, Instagram, Facebook, Spotify, dan downloader media lainnya |
| 🧠 **AI** | AI chat multi-model, AI image generator, edit gambar AI, text-to-speech |
| 🎨 **Maker / Canvas** | Sticker maker, quote maker, logo & teks efek, welcome card |
| 🛠️ **Tools** | QR code, screenshot web, cek resi, translate, converter, uploader |
| 🔎 **Search & Info** | Pencarian lagu, lirik, anime, berita, jadwal sholat, info cuaca |
| 🎮 **Game & RPG** | Game grup, kuis, RPG sederhana, fun command |
| 👥 **Grup** | Anti-link, welcome/leave, tag all, hidetag, manajemen member |
| 🕌 **Islami** | Jadwal sholat, Al-Quran, doa harian |
| ⭐ **Premium** | Sistem premium bot: limit harian gratis, premium tanpa limit, pembayaran QRIS |
| 👑 **Owner** | Broadcast, sewa grup, manajemen user & premium, eval khusus owner |

Ketik **`.menu`** di WhatsApp untuk melihat semua kategori yang berhasil dimuat.

## 🚀 Cara Install

### Syarat

- **Node.js 22** atau lebih baru
- `ffmpeg`, `imagemagick`, dan `webp` (untuk sticker & media)
- Nomor WhatsApp khusus bot
- **API key Lixey** — daftar gratis di [api.lixey.app](https://api.lixey.app)

### Install lokal / VPS

```bash
git clone https://github.com/Lexxyy-Lord/LixeyBotz.git
cd LixeyBotz
npm install
```

Lalu isi `config.js`:

```js
global.owner = ['628xxxxxxxxxx'];      // nomor owner, format 62xxx
global.numberowner = '628xxxxxxxxxx';
global.botNumber = '628xxxxxxxxxx';    // nomor WhatsApp bot
global.lixeyKey = 'ISI_API_KEY_KAMU';  // dari https://api.lixey.app
```

Jalankan:

```bash
npm start
```

Scan QR yang muncul di terminal dengan WhatsApp bot. Sesi tersimpan di folder `sessions/` —
**jangan pernah dibagikan**.

### Panel Pterodactyl

- Image/egg: **Node.js 22+**
- Startup command: `npm install && npm start`
- Upload isi repo ini ke panel, isi `config.js`, tekan **Start**, scan QR dari console.

## 🔑 API Key Lixey REST API

Bot ini memakai **[Lixey REST API](https://api.lixey.app)**:

- **989 endpoint**: Downloader • AI • Tools • Maker • Search • Info • Anime • Musik
- Respon JSON rapi, satu API key untuk semua endpoint
- Paket mulai **Rp5.000**, top-up poin mulai **Rp1.000**
- Coba gratis 10 request/hari tanpa API key di [api.lixey.app](https://api.lixey.app)
- Katalog lengkap: [api.lixey.app/docs](https://api.lixey.app/docs) •
  [api.lixey.app/api/endpoints-all](https://api.lixey.app/api/endpoints-all)

Daftar, ambil API key, tempel ke `global.lixeyKey` di `config.js`, selesai.

## ⚙️ Konfigurasi

Semua pengaturan ada di **`config.js`** (tidak memakai `.env`):

- `global.owner` / `global.numberowner` — nomor owner bot
- `global.botNumber` — nomor WhatsApp bot
- `global.lixeyKey` — API key dari [api.lixey.app](https://api.lixey.app)
- `global.nameowner`, `global.gc`, `global.instagram` — identitas & link
- `global.prefix` — prefix perintah (default `./#`)
- `global.qris` — gambar QRIS untuk pembayaran premium bot

## ⭐ Sistem Premium Bot

- User gratis: limit harian
- User premium: tanpa limit + akses fitur Pro/NSFW
- Owner bot membeli paket di [api.lixey.app](https://api.lixey.app), lalu menjual premium bot ke user
- Perintah: `.premium`, `.buyprem`, `.cekprem`

## ❓ FAQ

**Bot tidak membalas perintah?**
Pastikan nomor bot sudah terhubung (scan QR), `config.js` sudah diisi, dan API key valid.

**Fitur downloader/AI error?**
Cek status endpoint di [api.lixey.app/status](https://api.lixey.app/status) dan sisa poin
akunmu di dashboard [api.lixey.app](https://api.lixey.app).

**Bisa jalan di panel gratis?**
Bisa, selama panel mendukung Node.js 22+ dan ffmpeg. Panel Pterodactyl paling umum dipakai.

**API key dapat dari mana?**
Daftar di [https://api.lixey.app](https://api.lixey.app), verifikasi email, API key langsung aktif.

## 📄 Lisensi

MIT — bebas dipakai dan dimodifikasi. File `LICENSE` dipertahankan dari template asli.

## 🔗 Link Terkait

- 🌐 **Lixey REST API**: https://api.lixey.app
- 📚 **Playground / Dokumentasi**: https://api.lixey.app/docs
- 💸 **Harga**: https://api.lixey.app/pricing
- 📊 **Status Endpoint**: https://api.lixey.app/status
- 📸 **Instagram**: https://www.instagram.com/lix12__

---

<div align="center">

**LixeyBotz** — Bot WhatsApp MD • Downloader • AI • Sticker • Tools • Premium
Powered by [Lixey REST API](https://api.lixey.app)

</div>
