// Kompatibilitas fetch untuk plugin template: URL lama diarahkan ke API Lixey.
import { lixeyApi, lixeyBuffer, unwrap } from './lixeyApi.js';

const PATH_MAP = {
  '/api/download/tiktok': '/api/downloader/tiktok',
  '/api/download/douyin': '/api/downloader/douyin',
  '/api/download/igdowloader': '/api/downloader/instagram',
  '/api/download/igdowloader-v2': '/api/downloader/instagram-v2',
  '/api/download/fbdown': '/api/downloader/facebook',
  '/api/download/twitter2': '/api/downloader/twitter',
  '/api/download/ytmp3': '/api/downloader/ytmp3',
  '/api/download/ytmp4': '/api/downloader/ytdl',
  '/api/download/yt': '/api/downloader/ytdl',
  '/api/download/xnxxdl': '/api/nsfw/xnxxdl',
  '/api/search/xnxx': '/api/nsfw/xnxxsearch',
  '/api/search/yts': '/api/downloader/ytsearch',
  '/api/tools/nsfw-detect': '/api/nsfw/nsfwcheck',
  '/api/tools/remini': '/api/tools/hd-gambar',
  '/api/tools/translate': '/api/tools/translate',
  '/api/tools/ssweb': '/api/tools/ssweb',
  '/api/tools/webp2mp4': '/api/tools/hdvideo',
  '/api/search/openai-custom': '/api/ai/gemini',
  '/api/search/openai-logic': '/api/ai/deepseek',
  '/api/search/openai-image': '/api/ai/text2img',
  '/api/search/bard-ai': '/api/ai/gemini',
  '/api/search/lepton-ai': '/api/ai/felixchat',
  '/api/search/c-ai': '/api/ai/simsimi',
  '/api/maker/attp': '/api/sticker/brat',
  '/api/maker/ttp': '/api/sticker/brat',
  '/api/game/tebakgambar': '/api/games/tebakgambar',
  '/api/islamic/jadwalsholat': '/api/islamic/jadwalsholat',
  '/api/search/lepton-ai': '/api/ai/felixchat',
  '/api/search/c-ai': '/api/ai/simsimi',
  '/api/search/bard-img': '/api/ai/text2img',
  '/api/download/ttslide': '/api/downloader/tiktok',
  '/api/tools/decode-qr': '/api/tools/qr-decode',
  '/api/sound/texttosound': '/api/converter/edge-tts',
  '/api/maker/jadianime': '/api/ai/anime-converter',
  '/api/checkkey': '/api/info/cekapikey',
  '/api/checkexp': '/api/user/me',
  '/api/sticker/meme-kucing': '/api/search/stickerwa',
};

function mapPath(pathname) {
  const clean = pathname.replace(/\/+$/, '') || pathname;
  if (PATH_MAP[clean]) return PATH_MAP[clean];
  if (clean.startsWith('/api/download/')) return '/api/downloader/' + clean.split('/').pop();
  if (clean.startsWith('/api/game/')) return '/api/games/' + clean.split('/').pop();
  if (clean.startsWith('/api/muslim/')) return '/api/islamic/' + clean.split('/').pop();
  if (clean.startsWith('/api/maker/canvas-')) return '/api/canvas/efek-teks';
  return clean;
}

function paramsFrom(url) {
  const out = {};
  for (const [k, v] of url.searchParams.entries()) {
    if (['apikey', 'key', 'api_key'].includes(k)) continue;
    out[k] = v;
  }
  return out;
}

export async function lixeyFetch(input, init = {}) {
  const raw = typeof input === 'string' ? input : input?.url;
  let url;
  try {
    url = new URL(raw, global.lixeyBase || 'https://api.lixey.app');
  } catch {
    return fetch(input, init);
  }
  const host = url.hostname;
  const isOld = /betabotz|botcahx|aniqu\.site|lixey\.app/.test(host) || url.pathname.startsWith('/api/');
  if (!isOld) return fetch(input, init);

  const path = mapPath(url.pathname);
  const params = paramsFrom(url);
  try {
    const data = await lixeyApi(path, params, { method: (init.method || 'GET').toUpperCase() });
    const payload = data?.buffer
      ? data
      : { status: true, ...(typeof unwrap(data) === 'object' && unwrap(data) ? unwrap(data) : {}), result: unwrap(data), data: unwrap(data) };
    const body = data?.buffer ? data.buffer : Buffer.from(JSON.stringify(payload));
    const type = data?.contentType || (data?.buffer ? 'application/octet-stream' : 'application/json');
    return {
      ok: true,
      status: 200,
      headers: { get: (k) => (String(k).toLowerCase() === 'content-type' ? type : null) },
      json: async () => (data?.buffer ? { status: true, result: null } : payload),
      buffer: async () => (data?.buffer ? data.buffer : body),
      arrayBuffer: async () => (data?.buffer ? data.buffer : body),
      text: async () => (data?.buffer ? '' : JSON.stringify(payload)),
    };
  } catch (e) {
    const payload = { status: false, message: e.message || String(e) };
    return {
      ok: false,
      status: e.status || 500,
      headers: { get: () => 'application/json' },
      json: async () => payload,
      buffer: async () => Buffer.from(JSON.stringify(payload)),
      text: async () => JSON.stringify(payload),
    };
  }
}

export default lixeyFetch;
