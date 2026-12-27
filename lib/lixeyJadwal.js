// Jadwal sholat: nama kota -> /islamic/carikota (ID hash) -> /islamic/jadwalsholat?id=
import { lixeyApi } from './lixeyApi.js';

function findCityId(data) {
  const list = data?.results || data?.result?.results || data?.result || [];
  if (Array.isArray(list) && list[0]?.id) return String(list[0].id);
  const seen = new Set();
  const walk = (x) => {
    if (!x || typeof x !== 'object' || seen.has(x)) return null;
    seen.add(x);
    if (!Array.isArray(x) && x.id && (x.lokasi || x.kota || x.name)) return String(x.id);
    for (const v of Object.values(x)) {
      const found = walk(v);
      if (found) return found;
    }
    return null;
  };
  return walk(data);
}

export async function getJadwalSholat(cityName) {
  const kota = await lixeyApi('/api/islamic/carikota', { search: cityName });
  const id = findCityId(kota);
  if (!id) throw new Error(`Kota "${cityName}" tidak ditemukan. Coba nama kabupaten/kota lain, contoh: jakarta, semarang, surabaya.`);
  const data = await lixeyApi('/api/islamic/jadwalsholat', { id, 'time-zone': 'Asia/Jakarta' });
  const jadwal = data?.jadwal || data?.result?.jadwal;
  if (!jadwal) throw new Error('Data jadwal sholat hari ini tidak tersedia dari API.');
  return {
    city: data?.lokasi?.kota || cityName,
    province: data?.lokasi?.provinsi || '',
    date: jadwal.tanggal || '',
    timings: {
      Imsak: jadwal.imsak || '-',
      Subuh: jadwal.subuh || '-',
      Terbit: jadwal.terbit || '-',
      Dzuhur: jadwal.dzuhur || '-',
      Ashar: jadwal.ashar || '-',
      Maghrib: jadwal.maghrib || '-',
      Isya: jadwal.isya || '-',
    },
  };
}

export default getJadwalSholat;
