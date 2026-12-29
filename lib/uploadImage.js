import axios from 'axios';
import FormData from 'form-data';
import * as fileType from 'file-type';
import { LixeyApiError } from './lixeyApi.js';

const fromBuffer = fileType.fromBuffer || fileType.fileTypeFromBuffer;

function pickUrl(data) {
  if (!data) return null;
  if (typeof data === 'string' && /^https?:\/\//i.test(data)) return data;
  const r = data.result ?? data.data ?? data;
  if (typeof r === 'string' && /^https?:\/\//i.test(r)) return r;
  if (r && typeof r === 'object') {
    for (const k of ['url', 'link', 'file', 'download', 'cdn']) {
      if (typeof r[k] === 'string' && /^https?:\/\//i.test(r[k])) return r[k];
    }
  }
  return null;
}

export default async (buffer) => {
  const validBuffer = Buffer.from(buffer);
  const { ext = 'bin', mime = 'application/octet-stream' } = (await fromBuffer(validBuffer)) || {};
  const form = new FormData();
  form.append('file', validBuffer, {
    filename: `tmp.${ext}`,
    contentType: mime,
    knownLength: validBuffer.length,
  });
  const base = String(global.lixeyBase || 'https://api.lixey.app').replace(/\/$/, '');
  const key = global.lixeyKey || '';
  if (!key) throw new LixeyApiError(401, 'API key Lixey belum diisi di config.js.');
  // Upload sementara biar tidak membebani CDN sendiri; cdnfelix cadangan terakhir.
  let lastErr;
  for (const path of ['/api/uploader/uguu', '/api/uploader/tmpfiles', '/api/uploader/cdnfelix']) {
    try {
      const f = new FormData();
      f.append('file', validBuffer, { filename: `tmp.${ext}`, contentType: mime, knownLength: validBuffer.length });
      const { data } = await axios.post(`${base}${path}`, f, {
        params: { apikey: key },
        headers: { ...f.getHeaders() },
        timeout: 60000,
        maxBodyLength: Infinity,
      });
      if (data?.status === false) throw new Error(data.message || 'Upload gagal.');
      const url = pickUrl(data);
      if (!url) throw new Error('Upload berhasil tetapi URL tidak ditemukan.');
      return url.replace(/^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?/i, base);
    } catch (e) { lastErr = e; }
  }
  throw lastErr || new Error('Upload gagal.');
};
