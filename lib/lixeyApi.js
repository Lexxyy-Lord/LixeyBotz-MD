// Client terpusat API Lixey. Auth query apikey dari config.js (katalog juga menerima header x-api-key).
import { variantsFor } from './lixeyVariantMap.js';

const base = () => String(global.lixeyBase || 'https://api.lixey.app').replace(/\/$/, '');

export class LixeyApiError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}

const statusMessage = (status, serverMessage) => {
  if (serverMessage && !/<html/i.test(serverMessage) && !/cloudflare/i.test(serverMessage)) {
    return String(serverMessage).slice(0, 240);
  }
  return {
    400: 'Parameter kurang atau salah format.',
    401: 'API key Lixey ditolak. Owner: periksa key di config.js.',
    403: 'Kelas API key belum cukup untuk fitur ini.',
    404: 'Endpoint tidak ditemukan.',
    429: 'Poin habis atau kena batas request. Coba lagi nanti.',
    500: 'Server API sedang bermasalah, coba lagi nanti.',
    502: 'Sumber data fitur ini sedang bermasalah, coba lagi nanti.',
    504: 'Fitur ini terlalu lama merespons, coba lagi nanti.',
  }[status] || `Request API gagal (HTTP ${status}).`;
};

function apiKey() {
  const key = global.lixeyKey || '';
  if (!key) throw new LixeyApiError(401, 'API key Lixey belum diisi di config.js.');
  return key;
}

async function lixeyApiOnce(path, params = {}, { method = 'GET', timeoutMs = 60000, raw = false } = {}) {
  const url = new URL(base() + path);
  url.searchParams.set('apikey', apiKey());
  let body;
  const headers = {
    accept: 'application/json, image/*, video/*, audio/*, */*',
    'user-agent': 'LixeyBotz/1.0',
  };
  if (method === 'GET') {
    for (const [k, v] of Object.entries(params || {})) {
      if (v !== undefined && v !== null && v !== '') url.searchParams.set(k, String(v));
    }
  } else if (params instanceof FormData) {
    body = params;
  } else {
    headers['content-type'] = 'application/json';
    body = JSON.stringify(params || {});
  }
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(url, { method, headers, body, signal: controller.signal });
    const type = res.headers.get('content-type') || '';
    if (/json/.test(type) || raw === false && /json/.test(type)) {
      const data = await res.json().catch(() => null);
      if (!res.ok || data?.status === false) {
        throw new LixeyApiError(res.status, statusMessage(res.status, data?.message || data?.error || data?.msg || data?.detail));
      }
      return data;
    }
    const buffer = Buffer.from(await res.arrayBuffer());
    if (!res.ok) {
      let msg = statusMessage(res.status);
      try {
        const parsed = JSON.parse(buffer.toString('utf8'));
        msg = statusMessage(res.status, parsed?.message || parsed?.detail);
      } catch {}
      throw new LixeyApiError(res.status, msg);
    }
    if (/json/.test(type)) {
      const data = JSON.parse(buffer.toString('utf8'));
      if (data?.status === false) throw new LixeyApiError(res.status, statusMessage(res.status, data?.message));
      return data;
    }
    return { status: true, result: buffer, contentType: type, buffer };
  } catch (e) {
    if (e instanceof LixeyApiError) throw e;
    if (e.name === 'AbortError') throw new LixeyApiError(504, statusMessage(504));
    throw new LixeyApiError(0, 'Tidak bisa terhubung ke API Lixey. Periksa koneksi server bot.');
  } finally {
    clearTimeout(timer);
  }
}

function shufflePaths(list) {
  const arr = [...list];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export async function lixeyApi(path, params = {}, opts = {}) {
  const { fallback = true, method = 'GET' } = opts;
  const group = fallback ? variantsFor(path) : null;
  if (!group || group.length < 2) return lixeyApiOnce(path, params, opts);

  const ordered = [path, ...shufflePaths(group.map((v) => v.path).filter((p) => p !== path))];
  let last = null;
  for (const candidate of ordered) {
    const variant = group.find((v) => v.path === candidate);
    const nextMethod = candidate === path ? method : String(variant?.method || method).toUpperCase();
    // FormData hanya cocok untuk varian multipart. Varian GET memakai field teks yang sama bila ada.
    if (params instanceof FormData && nextMethod === 'GET') continue;
    try {
      return await lixeyApiOnce(candidate, params, { ...opts, method: nextMethod });
    } catch (e) {
      last = e;
    }
  }
  throw last || new LixeyApiError(500, 'Semua varian endpoint gagal.');
}

export async function lixeyBuffer(path, params = {}, opts = {}) {
  const data = await lixeyApi(path, params, { ...opts, raw: true });
  if (data?.buffer) return data;
  if (Buffer.isBuffer(data?.result)) return { buffer: data.result, contentType: data.contentType || '' };
  const url = pickFirstUrl(data);
  if (url) {
    const res = await fetch(url, { headers: { 'user-agent': 'LixeyBotz/1.0' } });
    if (!res.ok) throw new LixeyApiError(res.status, 'Gagal mengunduh media hasil API.');
    return { buffer: Buffer.from(await res.arrayBuffer()), contentType: res.headers.get('content-type') || '' };
  }
  throw new LixeyApiError(500, 'API tidak mengembalikan file media.');
}

export function unwrap(data) {
  if (!data || typeof data !== 'object') return data;
  if (data.result !== undefined) return data.result;
  if (data.data !== undefined) return data.data;
  if (data.output !== undefined) return data.output;
  return data;
}

export function pickFirstUrl(data) {
  const urls = collectUrls(data);
  return urls.videos[0] || urls.images[0] || urls.audios[0] || urls.others[0] || null;
}

export function collectUrls(data) {
  const videos = [], audios = [], images = [], others = [];
  const seen = new Set();
  const walk = (x, keyHint = '') => {
    if (!x) return;
    if (typeof x === 'string') {
      let s = x.trim();
      if (s.startsWith('/api/')) s = base() + s;
      if (!/^https?:\/\//i.test(s) || seen.has(s)) return;
      seen.add(s);
      const k = keyHint.toLowerCase();
      if (/\.(mp3|m4a|aac|ogg|opus)(\?|$)/i.test(s) || /(^|[^a-z])(audio|music|mp3|sound)([^a-z]|$)/.test(k)) audios.push(s);
      else if (/\.(jpg|jpeg|png|webp|gif)(\?|$)/i.test(s) || /image|photo|cover|thumb|avatar|preview/.test(k)) images.push(s);
      else if (/\.(mp4|mov|webm|mkv)(\?|$)/i.test(s) || /video|play|nowm|mp4|hdplay|no_?watermark|wmplay/.test(k)) videos.push(s);
      else others.push(s);
      return;
    }
    if (Array.isArray(x)) {
      for (const v of x) walk(v, keyHint);
      return;
    }
    if (typeof x === 'object') {
      for (const [k, v] of Object.entries(x)) walk(v, keyHint ? `${keyHint} ${k}` : k);
    }
  };
  walk(data);
  return { videos, audios, images, others };
}

export function findTitle(data) {
  const seen = new Set();
  const walk = (x) => {
    if (!x || typeof x !== 'object' || seen.has(x)) return null;
    seen.add(x);
    for (const k of ['title', 'desc', 'caption', 'description', 'name']) {
      if (typeof x[k] === 'string' && x[k].trim()) return x[k].trim();
    }
    for (const v of Object.values(x)) {
      const f = walk(v);
      if (f) return f;
    }
    return null;
  };
  return walk(data);
}

function cleanText(v) {
  return String(v).replace(/<br\s*\/?>/gi, '\n').replace(/<[^>]+>/g, '').replace(/\n{3,}/g, '\n\n').trim();
}
function flattenText(value, depth = 0) {
  if (value == null) return '';
  if (typeof value === 'string' || typeof value === 'number' || typeof value === 'boolean') return cleanText(value);
  if (depth > 3) return '';
  if (Array.isArray(value)) {
    return value.slice(0, 12).map((v, i) => {
      if (v && typeof v === 'object') {
        const title = v.title || v.name || v.judul || v.username || '';
        const url = v.url || v.link || v.href || '';
        const extra = v.duration || v.views || '';
        return `${i + 1}. ${[title, extra, url].filter(Boolean).join(' | ') || flattenText(v, depth + 1)}`;
      }
      return `${i + 1}. ${flattenText(v, depth + 1)}`;
    }).join('\n');
  }
  const lines = [];
  for (const [k, v] of Object.entries(value)) {
    if (v == null || k === 'raw' || k === 'cookies') continue;
    if (typeof v === 'object') {
      const inner = flattenText(v, depth + 1);
      if (inner) lines.push(`*${k}*:\n${inner}`);
    } else {
      lines.push(`*${k}*: ${cleanText(v)}`);
    }
  }
  return lines.join('\n');
}

export async function sendLixeyResult(conn, m, data, title = 'LixeyBotz') {
  if (data?.buffer && Buffer.isBuffer(data.buffer)) {
    const type = data.contentType || '';
    if (/image/.test(type)) return conn.sendMessage(m.chat, { image: data.buffer, caption: `_${global.wm}_` }, { quoted: m });
    if (/video/.test(type)) return conn.sendMessage(m.chat, { video: data.buffer, caption: `_${global.wm}_` }, { quoted: m });
    if (/audio/.test(type)) return conn.sendMessage(m.chat, { audio: data.buffer, mimetype: 'audio/mpeg' }, { quoted: m });
    return conn.sendMessage(m.chat, { document: data.buffer, fileName: 'lixey.bin', mimetype: type || 'application/octet-stream' }, { quoted: m });
  }
  const payload = unwrap(data);
  const { videos, audios, images } = collectUrls(payload);
  const captionTitle = findTitle(payload) || findTitle(data);
  let capt = `乂 *${title}*`;
  if (captionTitle) capt += `\n◦ *Title* : ${captionTitle}`;
  capt += `\n_${global.wm || '© LixeyBotz'}_`;
  capt = cleanText(capt);

  if (videos.length) {
    await conn.sendMessage(m.chat, { video: { url: videos[0] }, mimetype: 'video/mp4', caption: capt }, { quoted: m });
    return;
  }
  if (images.length && images.length <= 5 && !Array.isArray(payload?.results) && !Array.isArray(payload?.contents)) {
    await conn.sendFile(m.chat, images[0], 'lixey.jpg', capt, m);
    return;
  }
  if (audios.length && !images.length) {
    await conn.sendMessage(m.chat, { audio: { url: audios[0] }, mimetype: 'audio/mpeg' }, { quoted: m });
    return;
  }
  let text;
  if (typeof payload === 'string') text = cleanText(payload);
  else text = cleanText(flattenText(payload));
  if (!text) text = 'Tidak ada data untuk ditampilkan.';
  if (text.length > 3500) text = text.slice(0, 3500) + '\n…';
  await m.reply(`${capt}\n\n${text}`);
}

export async function lixeyGame(path, params = {}) {
  const data = await lixeyApi(path, params);
  const result = unwrap(data);
  if (result && typeof result === 'object' && !Array.isArray(result)) {
    return { status: true, ...result, result };
  }
  return { status: true, result };
}

export default lixeyApi;

// Notifikasi poin owner menipis/habis, cek berkala 10 menit, sekali per keadaan.
let _poinState='ok'
async function cekPoinOwner(){
  try{
    if(!global.conn?.sendMessage || !global.lixeyKey) return
    const res=await fetch(base()+'/api/user/me?apikey='+encodeURIComponent(global.lixeyKey))
    const data=await res.json().catch(()=>null); const r=data?.result||data?.data||data||{}
    const poin=Number(r.poin??r.points??r.sisa_poin??r.balance); if(!Number.isFinite(poin)) return
    const kelas=r.kelas||r.plan||r.class||'-'; const berlaku=r.berlaku_sampai||r.expired_at||r.expires_at||'-'
    const owner=String(global.numberowner||(Array.isArray(global.owner)?global.owner[0]:'')||'').replace(/[^0-9]/g,''); if(!owner) return
    const {kirimSistem}=await import('./systemMsg.js')
    if(poin<=0 && _poinState!=='habis'){_poinState='habis'; await kirimSistem(global.conn,owner+'@s.whatsapp.net','poin-habis','🚫 POIN API HABIS','Sisa poin : 0\n\nCommand API berhenti sampai top up.','Top up di api.lixey.app, sesudah itu bot jalan lagi otomatis.')}
    else if(poin<1000 && _poinState==='ok'){_poinState='menipis'; await kirimSistem(global.conn,owner+'@s.whatsapp.net','poin-menipis','⚠️ POIN API MENIPIS',`Sisa poin : ${poin.toLocaleString('id-ID')} poin\nKelas     : ${kelas}\nBerlaku   : ${berlaku}\n\nBot masih jalan, tapi poin bisa habis.`,'Top up di api.lixey.app biar bot tidak berhenti.')}
    else if(poin>=1000) _poinState='ok'
  }catch{}
}
setInterval(cekPoinOwner,10*60*1000).unref?.()
setTimeout(cekPoinOwner,60*1000).unref?.()
