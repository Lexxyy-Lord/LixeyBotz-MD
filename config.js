const __filename = import.meta.filename;

// Timezone bot. Bukan pembacaan konfigurasi dari environment.
process.env.TZ = 'Asia/Jakarta';

// ===== LixeyBotz =====
// Semua konfigurasi bot ditulis di file ini. Jangan pakai .env.
global.owner = ['628xxxxxxxxxx']; // nomor owner, format 62xxx. Bisa lebih dari satu.
global.mods = ['628xxxxxxxxxx'];
global.prems = ['628xxxxxxxxxx'];
global.nameowner = 'Felix';
global.numberowner = '628xxxxxxxxxx';
global.mail = '';
global.gc = ''; // link grup
global.wm = '© LixeyBotz';
global.wait = '_*Tunggu sedang di proses...*_';
global.eror = '_*Gagal memproses perintah.*_\nCoba lagi sebentar, atau laporkan ke owner.';
global.stiker_wait = '*⫹⫺ Stiker sedang dibuat...*';
global.qris = '';
global.thumb = ''; // kosong = pakai media/banner.png
global.packname = 'LixeyBotz';
global.author = 'LixeyBotz';
global.maxwarn = '3';
global.lapor = false;
global.groupLapor = '';
global.sewaGroupLink = '';
global.sewaMaxGroupsPerUser = 20;
global.sewaGroupJid = '';
global.sewaExpireWarnMinutes = 1;
global.idchannel = [];
global.autobio = false;
global.antiporn = false;
global.prefix = './#';
global.port = 0; // 0 = port acak. Isi angka jika panel butuh port tetap.

// Limit user gratis. Premium, owner, dan nomor di global.prems tidak memakai limit.
global.limitAwal = 50; // limit saat user pertama kali tercatat
global.limitHarian = 50; // reset setiap hari 00.00 WIB

// Contoh harga premium. Ubah nama, hari, dan harga sesuai kebutuhan.
// hari: 0 = permanen.
global.hargaPrem = [
  { nama: '1 Hari', hari: 1, harga: 2000 },
  { nama: '7 Hari', hari: 7, harga: 10000 },
  { nama: '30 Hari', hari: 30, harga: 25000 },
  { nama: 'Permanen', hari: 0, harga: 50000 },
];

// API Lixey
global.lixeyKey = 'ISI_API_KEY_LIXEY_KAMU';
global.lixeyBase = 'https://api.lixey.app';

// Sisa kompatibilitas template yang sudah tidak dipakai untuk API luar.

import fs from 'fs';
import chalk from 'chalk';
import { pathToFileURL } from 'url';
let file = import.meta.filename;
fs.unwatchFile(file);
global.botNumber = '628xxxxxxxxxx'; // nomor WhatsApp bot
global.instagram = '';
global.spam = false;
global.gcspam = false;
global.aksesKey = global.lixeyKey;
global.APIs = { lixey: global.lixeyBase };
global.APIKeys = { [global.lixeyBase]: global.lixeyKey };

fs.watchFile(file, async () => {
  fs.unwatchFile(file);
  console.log(chalk.redBright("Update 'config.js', harap bot di restart!"));
  await import(pathToFileURL(file).href + '?update=' + Date.now());
});
