let handler = async (m, { command, text }) => {
  let ter = String(command || '').match(/^h([aiueo])l\1h/i)?.[1]?.toLowerCase()
  if (!ter) throw 'Pakai halah, hilih, huluh, heleh, atau holoh.'
  let txt = m.quoted ? m.quoted.text ? m.quoted.text : text ? text : m.text : text ? text : m.text
  await m.reply(txt.replace(/[aiueo]/g, ter).replace(/[AIUEO]/g, ter.toUpperCase()))
}
handler.help = [...'aiueo'].map(v => `h${v}l${v}h <teks>`)
handler.tags = ['tools']
handler.command = /^h([aiueo])l\1h/i

export default handler
