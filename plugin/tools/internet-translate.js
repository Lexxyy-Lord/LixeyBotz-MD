import { lixeyApi } from '../../lib/lixeyApi.js'

const defaultLang = 'id'

let handler = async (m, { args, usedPrefix, command }) => {
  if (!args[0] && !m.quoted) throw `Contoh: ${usedPrefix}${command} id how are you`
  let lang = args[0]
  let text = args.slice(1).join(' ')
  if ((args[0] || '').length !== 2) {
    lang = defaultLang
    text = args.join(' ')
  }
  if (!text && m.quoted && m.quoted.text) text = m.quoted.text
  if (!text) throw 'Teks yang diterjemahkan kosong.'
  const data = await lixeyApi('/api/tools/translate', { text, target: lang })
  const translated = data?.data?.translated_text || data?.result?.translated_text || data?.result || data?.translated_text
  if (!translated) throw 'API tidak mengembalikan hasil terjemahan.'
  await m.reply(String(translated))
}

handler.help = ['tr <kode bahasa> <teks>']
handler.tags = ['tools']
handler.command = /^(translate|tl|trid|tr)$/i
handler.limit = 10
export default handler
