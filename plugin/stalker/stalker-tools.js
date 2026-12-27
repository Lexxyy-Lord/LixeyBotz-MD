import { lixeyApi, sendLixeyResult } from '../../lib/lixeyApi.js'

const NO_PADANAN = new Set(['supersusstalk', 'hokstalk'])

let handler = async (m, { conn, text, usedPrefix, command }) => {
  try {
    if (NO_PADANAN.has(command)) throw 'Fitur ini belum punya padanan di API Lixey.'
    const input = (text || '').trim() || (m.quoted && (m.quoted.text || m.quoted.caption) || '')
    if (!input) throw `Contoh:\n${usedPrefix + command} ${command.startsWith('mlstalk') ? '1264042367 15139' : 'contoh'}`
    await m.reply(global.wait)
    let data
    let title
    if (command === 'ffstalk') {
      data = await lixeyApi('/api/games/freefire', { uid: input }, { method: 'GET' })
      title = 'Info akun Free Fire'
    } else if (command.startsWith('mlstalk')) {
      const [id, server] = input.split(/\s+/)
      if (!id || !server) throw `Format: ${usedPrefix + command} <id> <server>`
      data = await lixeyApi('/api/search/stalker-ml', { id, server }, { method: 'GET' })
      title = 'Mobile Legends Stalker'
    } else if (command === 'genshinstalk' || command === 'stalkgenshin') {
      data = await lixeyApi('/api/search/stalker-genshin', { uid: input }, { method: 'GET' })
      title = 'Genshin Stalker'
    } else if (command === 'npmstalk') {
      data = await lixeyApi('/api/search/npm', { q: input }, { method: 'GET' })
      title = 'NPM Search'
    } else if (command === 'gistalk' || command === 'repostalk') {
      const username = input.replace(/^@/, '').replace(/^https?:\/\/(?:www\.)?github\.com\//i, '').split(/[/?#]/)[0]
      data = await lixeyApi('/api/search/github-stalk', { username }, { method: 'GET' })
      title = 'GitHub Stalk'
    } else {
      throw 'Fitur ini belum punya padanan di API Lixey.'
    }
    await sendLixeyResult(conn, m, data, title)
  } catch (e) {
    throw e?.message || e
  }
}

handler.help = ['ffstalk', 'mlstalk', 'mlstalk2', 'mlstalk3', 'supersusstalk', 'npmstalk', 'repostalk', 'genshinstalk', 'gistalk', 'stalkgenshin', 'hokstalk']
handler.tags = ['stalk']
handler.command = handler.help
handler.limit = 5

export default handler
