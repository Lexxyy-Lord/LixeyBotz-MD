import cp from 'child_process'
import { promisify } from 'util'
let exec = promisify(cp.exec).bind(cp)
let handler = async (m, { conn}) => {
	await conn.reply(m.chat, `Please Wait`, m)
    let o
    try {
        o = await exec('python3 speed.py --share --secure', { timeout: 90000 })
    } catch (e) {
        o = e
    } finally {
        const stdout = String(o?.stdout || '').trim()
        const stderr = String(o?.stderr || o?.message || '').trim()
        if (stdout)
            conn.sendMessage(m.chat, { image: { url: 'https://telegra.ph/file/ec8cf04e3a2890d3dce9c.jpg' }, caption: stdout, mentions: [m.sender] }, { quoted: m });
        else if (stderr) m.reply('Speedtest gagal: ' + stderr.slice(0, 300))
        else m.reply('Speedtest gagal.')
    }
}
handler.help = ['speedtest']
handler.tags = ['info']
handler.command = /^(speedtest|ookla)$/i
handler.premium = false
export default handler
