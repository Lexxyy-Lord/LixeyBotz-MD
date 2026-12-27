import { lixeyApi, unwrap } from '../../lib/lixeyApi.js'

let handler = async (m, { text, usedPrefix, command }) => {
  const input = (text || '').trim() || (m.quoted && (m.quoted.text || m.quoted.caption) || '')
  
  const params = {}
  
  await m.reply(global.wait)
  const data = await lixeyApi('/api/fun/fakta', params)
  const result = unwrap(data)
  const teks = (result && (result.fakta || result.fact || result))
  if (!teks) throw 'API tidak mengembalikan data.'
  await m.reply(String(teks) + '\n\n_' + (global.wm || '© LixeyBotz') + '_')
}

handler.help = ['taugasih','fakta']
handler.tags = ['fun']
handler.command = /^(taugasih|fakta)$/i
handler.limit = 5
export default handler
