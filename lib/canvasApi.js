import fetch from 'node-fetch';
import uploadImage from './uploadImage.js';

const CANVAS_MAP = {
  'canvas-bratImg': 'efek-teks',
  'canvas-bratVermeil': 'efek-teks',
  'canvas-bratvidVermeil': 'efek-teks',
  'canvas-bratBlack': 'efek-teks',
  'canvas-bratGreen': 'efek-teks',
  'canvas-bratGojo': 'efek-teks',
  'canvas-igqc': 'fake-iqc',
  'canvas-igstoryImg': 'fake-ig',
  'canvas-iqcDark': 'fake-iqc',
  'canvas-iqcImage': 'fake-iqc',
  'canvas-iqcPink': 'fake-iqc',
  'canvas-jarvisMeme': 'memegen',
  'canvas-kompasCanvas': 'newspaper-typography',
  'canvas-postIg': 'fake-ig',
  'canvas-qcwa': 'quotly',
  welcome4: 'welcome',
  goodbye4: 'welcome',
};

export const parts = (text) =>
  String(text || '')
    .split('|')
    .map((v) => v.trim());

export const clock = (sep = ':') =>
  new Intl.DateTimeFormat('id-ID', {
    timeZone: 'Asia/Jakarta',
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  })
    .format(new Date())
    .replace(':', sep);

export const imageSource = (m) => {
  const src = m.quoted && m.quoted.download ? m.quoted : m;
  const mime = src.msg?.mimetype || src.mimetype || src.mtype || '';
  return /image/i.test(mime) ? src : null;
};

export const imageUrl = async (m) => {
  const src = imageSource(m);
  if (!src) throw 'Kirim atau balas sebuah gambar.';
  const buffer = await src.download();
  if (!buffer || buffer.length < 1024) throw 'Gambar gagal diunduh, coba kirim ulang.';
  const url = await uploadImage(buffer);
  if (!/^https?:\/\//i.test(url || '')) throw 'Gagal mengunggah gambar, coba kirim ulang.';
  return url;
};

export const optionalImageUrl = async (m) => (imageSource(m) ? imageUrl(m) : null);

export const avatarUrl = async (conn, jid, fallback) => {
  try {
    const url = await conn.profilePictureUrl(jid, 'image');
    if (/^https?:\/\//i.test(url || '')) return url;
  } catch {}
  return fallback;
};

const request = async (path, params) => {
  const base = String(global.lixeyBase || 'https://api.lixey.app').replace(/\/$/, '');
  const mapped = CANVAS_MAP[path] || path.replace(/^canvas-/, '');
  const query = new URLSearchParams();
  if (global.lixeyKey) query.set('apikey', global.lixeyKey);
  for (const [k, v] of Object.entries(params || {})) {
    if (v !== undefined && v !== null && v !== '') query.set(k, String(v));
  }
  return fetch(`${base}/api/canvas/${mapped}?${query}`, {
    headers: { 'user-agent': 'LixeyBotz/1.0' },
  });
};

const pickCanvasUrl = (data) => {
  const seen = new Set();
  const walk = (x) => {
    if (!x || seen.has(x)) return null;
    if (typeof x === 'string' && /^https?:\/\//i.test(x)) return x;
    if (typeof x !== 'object') return null;
    seen.add(x);
    for (const k of ['url', 'image', 'result', 'data', 'link']) {
      const found = walk(x[k]);
      if (found) return found;
    }
    for (const v of Object.values(x)) {
      const found = walk(v);
      if (found) return found;
    }
    return null;
  };
  return walk(data);
};

export const canvas = async (path, params) => {
  let res = await request(path, params);
  if (res.status >= 500) res = await request(path, params);
  const type = res.headers.get('content-type') || '';
  if (res.status === 200 && /^(image|video)\//.test(type)) {
    return { buffer: await res.buffer(), type };
  }
  let message = `HTTP ${res.status}`;
  try {
    const body = await res.json();
    if (body?.status === false) throw body.message || message;
    const url = pickCanvasUrl(body);
    if (url) {
      const media = await fetch(url, { headers: { 'user-agent': 'LixeyBotz/1.0' } });
      if (!media.ok) throw `Gagal mengunduh hasil canvas (HTTP ${media.status}).`;
      return { buffer: await media.buffer(), type: media.headers.get('content-type') || 'image/png' };
    }
    if (body?.message) message = body.message;
  } catch (e) {
    if (typeof e === 'string') throw e;
    if (e?.message && e.message !== message) throw e.message;
  }
  throw message;
};

export const guard = (run) => async (m, ctx) => {
  try {
    await run(m, ctx);
  } catch (e) {
    console.log(e);
    throw e;
  }
};
