import { lixeyApi, sendLixeyResult } from '../../lib/lixeyApi.js'

let handler = async (m, { conn, text, usedPrefix, command }) => {
  try {
    if (command !== 'checksub') throw 'Fitur ini belum punya padanan di API Lixey.'
    const input = (text || '').trim()
    if (!input) throw `Contoh:\n${usedPrefix + command} example.com`
    await m.reply(global.wait)
    const data = await lixeyApi('/api/tools/subdomain-finder', { domain: input }, { method: 'GET' })
    await sendLixeyResult(conn, m, data, 'Subdomain Finder')
  } catch (e) {
    throw e?.message || e
  }
}

handler.help = ['createsub', 'checksub', 'createdomain', 'createsubdomain']
handler.tags = ['tools']
handler.command = ['createsub', 'checksub', 'createdomain', 'createsubdomain']
handler.limit = 5

export default handler
