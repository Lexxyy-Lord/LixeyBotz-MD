# LixeyBotz

Bot WhatsApp berbasis template zapo ESM. Semua fitur API diarahkan ke `https://api.lixey.app`.

## Syarat

- Node.js 22 atau lebih baru
- ffmpeg, imagemagick, dan webp
- API key Lixey

## Konfigurasi

Semua pengaturan ada di `config.js`. Tidak memakai `.env`.

Isi minimal:

- `global.owner` dan `global.numberowner`
- `global.botNumber`
- `global.lixeyKey`
- `global.nameowner`, link grup, Instagram, thumbnail bila perlu

## Panel Pterodactyl

- Node 22+
- Startup: `npm install && npm start`
- Console panel tidak perlu mengetik perintah pairing

`npm start` menyalin plugin dari `plugin/<kategori>/` ke `plugins/` lalu menjalankan bot.

## API

- Katalog: `https://api.lixey.app/api/endpoints-all`
- Auth: query `apikey` dari `config.js` (katalog juga menerima header `x-api-key`)
- Key diisi di `config.js`

Perintah kategori `user` hanya untuk owner bot.

## Premium dan limit

User gratis mendapat limit harian (`global.limitHarian`, default 50) dan hanya memakai endpoint kelas Free/Basic. Biaya limit mengikuti poin katalog API. Endpoint kelas Pro ke atas dan NSFW khusus premium.

Owner dan nomor di `global.prems` premium permanen. Premium berbayar memakai `premiumTime` dan turun ke gratis setelah habis.

Harga ada di `global.hargaPrem`. Perintah: `.buyprem`, `.cekprem`, `.premium`, `.addprem`, `.delprem`, `.listprem`.

## Menu

Ketik `.menu`. Daftar kategori dibangun dari plugin yang berhasil dimuat. Menu NSFW berisi pencarian, unduhan, dan cek media, bukan galeri. Tanda `Ⓟ` berarti premium, `Ⓛ` berarti memakai limit.

## Lisensi

Template asli memakai lisensi MIT. File `LICENSE` dipertahankan.
