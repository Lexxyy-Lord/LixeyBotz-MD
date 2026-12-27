import { lixeyBuffer } from '../../lib/lixeyApi.js'

const STYLE = {
  neonlight: 'neon', neongreen: 'neon', neondevil: 'neon', neongalaxy: 'neon',
  magma: 'fire', ice: 'ice', blood: 'blood', thunder2: 'thunder',
  christmas: 'christmas', vintage: 'vintage', glossy: 'glossy',
}

let handler = async (m, { conn, command, text, usedPrefix }) => {
  if (!text) throw `Contoh: ${usedPrefix + command} LixeyBotz`
  await m.reply(global.wait)
  const style = STYLE[command] || 'neonglitch'
  const { buffer } = await lixeyBuffer('/api/canvas/efek-teks', { text, style })
  await conn.sendMessage(m.chat, { image: buffer, caption: `_${global.wm}_` }, { quoted: m })
}
handler.command = handler.help = ['giraffe','magma','batman','marvelstudio2','marvelstudio','avengers','ninjalogo','glitch3','glitch2','glitch','grafity','grafity2','blood','jokerlogo','hallowen2','space','thunder2','1917','3dstone','harrypotter','wolflogo','naturalleaves','blackpink','blackpink2','dropwater','christmas','gradient','captainamerica','rusty','ice','honey','koi','lava','bread','strawberry','toxic','wicker','fabric','pornhub','holograpic','deluxesilver','writing','engraved','gluetext','neondevil','skytext','vintage','multicolor','scifi','artpapper','glossy','watercolor','neongreen','brokenglass','valentine2','neonlight','neongalaxy','hallowen','valentine']
handler.tags = ['maker']
handler.limit = 5
export default handler
