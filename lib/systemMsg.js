// Pesan sistem gaya kotak + banner beda per pesan.
import fs from 'fs'
import path from 'path'
export function kotak(title, body, foot='') {
  const lines = String(body||'').split('\n')
  return [`╭─「 ${title} 」`,'│',...lines.map(l=>'│ '+l),'│', foot?`╰─ ${foot}`:'╰──────────────────'].join('\n')
}
export async function kirimSistem(conn, chat, nama, title, body, foot='', quoted=null) {
  const text = kotak(title, body, foot)
  const candidates=[path.join(process.cwd(),'media/system',nama+'.jpg'),path.join(import.meta.dirname,'../media/system',nama+'.jpg')]
  const p=candidates.find(x=>fs.existsSync(x))
  if (p && conn?.sendMessage) return conn.sendMessage(chat,{image:fs.readFileSync(p),caption:text},{quoted})
  if (conn?.sendMessage) return conn.sendMessage(chat,{text},{quoted})
  return text
}
