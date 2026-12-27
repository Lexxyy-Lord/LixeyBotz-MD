import { lixeyApi, unwrap } from '../../lib/lixeyApi.js'

let handler = async (m, { text, usedPrefix, command }) => {
  const input = (text || '').trim() || (m.quoted && (m.quoted.text || m.quoted.caption) || '')
  
  const params = {}
  
  await m.reply(global.wait)
  const data = await lixeyApi('/api/fun/quote', params)
  const result = unwrap(data)
  const teks = (result && (result.quote || result.quotes || result))
  if (!teks) throw 'API tidak mengembalikan data.'
  await m.reply(String(teks) + '\n\n_' + (global.wm || '© LixeyBotz') + '_')
}

handler.help = ['galau']
handler.tags = ['quotes']
handler.command = /^(galau)$/i
handler.limit = 5
export default handler
