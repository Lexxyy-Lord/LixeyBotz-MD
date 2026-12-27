import { lixeyApi, unwrap } from '../../lib/lixeyApi.js'

let handler = async (m, { text, usedPrefix, command }) => {
  const input = (text || '').trim() || (m.quoted && (m.quoted.text || m.quoted.caption) || '')
  
  const params = {}
  
  await m.reply(global.wait)
  const data = await lixeyApi('/api/fun/joke', params)
  const result = unwrap(data)
  const teks = (result && (result.joke || result.quote || result))
  if (!teks) throw 'API tidak mengembalikan data.'
  await m.reply(String(teks) + '\n\n_' + (global.wm || '© LixeyBotz') + '_')
}

handler.help = ['bacot']
handler.tags = ['quotes']
handler.command = /^(bacot)$/i
handler.limit = 5
export default handler
