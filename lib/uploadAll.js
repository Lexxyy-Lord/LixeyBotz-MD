import axios from 'axios'
import FormData from 'form-data'
import * as fileType from 'file-type'
const fromBuffer = fileType.fromBuffer || fileType.fileTypeFromBuffer

async function post(url, fields, fileField, buffer, filename, mime) {
  const form = new FormData()
  for (const [k, v] of Object.entries(fields)) form.append(k, v)
  form.append(fileField, buffer, { filename, contentType: mime, knownLength: buffer.length })
  const { data } = await axios.post(url, form, { headers: { ...form.getHeaders(), 'User-Agent': 'LixeyBotz' }, timeout: 60000, maxBodyLength: Infinity })
  return data
}

export const UPLOAD_CHOICES = [
  ['Uguu', '3 jam', '/api/uploader/uguu'],
  ['Tmpfiles', '1 jam', '/api/uploader/tmpfiles'],
  ['Termai', 'permanen', '/api/uploader/termai'],
  ['ImgBB', 'permanen', '/api/uploader/imgbb-upload'],
  ['Top4Top', 'permanen', '/api/uploader/top4top'],
  ['Gofile', 'sementara', '/api/uploader/gofile'],
]

export async function uploadChoice(buffer, index) {
  const buf = Buffer.from(buffer)
  const { ext = 'bin', mime = 'application/octet-stream' } = (await fromBuffer(buf)) || {}
  const base = String(global.lixeyBase || 'https://api.lixey.app').replace(/\/$/, '')
  const [name, expired, path] = UPLOAD_CHOICES[index]
  const d = await post(`${base}${path}?apikey=${global.lixeyKey || ''}`, {}, 'file', buf, `lixey.${ext}`, mime)
  if (d?.status === false) throw new Error(d.message || 'Upload gagal.')
  const r = d.result ?? d.data ?? d
  const url = typeof r === 'string' ? r : (r.url || r.link || r.file || r.download)
  return { name, expired, url: String(url).replace(/^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?/i, base) }
}

export default async (buffer) => {
  const buf = Buffer.from(buffer)
  const { ext = 'bin', mime = 'application/octet-stream' } = (await fromBuffer(buf)) || {}
  const filename = `lixey.${ext}`
  const base = String(global.lixeyBase || 'https://api.lixey.app').replace(/\/$/, '')
  const viaApi = (path) => async () => {
    const d = await post(`${base}${path}?apikey=${global.lixeyKey || ''}`, {}, 'file', buf, filename, mime)
    if (d?.status === false) throw new Error(d.message || 'gagal')
    const r = d.result ?? d.data ?? d
    const url = typeof r === 'string' ? r : (r.url || r.link || r.file || r.download)
    return String(url).replace(/^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?/i, base)
  }
  const jobs = [
    ['Uguu (3 jam)', viaApi('/api/uploader/uguu')],
    ['Tmpfiles (1 jam)', viaApi('/api/uploader/tmpfiles')],
    ['Termai (permanen)', viaApi('/api/uploader/termai')],
    ['ImgBB (permanen)', viaApi('/api/uploader/imgbb-upload')],
    ['Top4Top (permanen)', viaApi('/api/uploader/top4top')],
    ['Gofile (sementara)', viaApi('/api/uploader/gofile')],
  ]
  const settled = await Promise.allSettled(jobs.map(([, fn]) => fn()))
  return jobs.map(([name], i) => ({ name, url: settled[i].status === 'fulfilled' && /^https?:\/\//.test(settled[i].value) ? settled[i].value : null }))
}
