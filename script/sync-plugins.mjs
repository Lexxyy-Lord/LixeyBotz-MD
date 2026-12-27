// Plugin sumber ada di plugin/<kategori>/. Loader template membaca folder datar plugins/.
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const src = path.join(root, 'plugin');
const dest = path.join(root, 'plugins');

fs.rmSync(dest, { recursive: true, force: true });
fs.mkdirSync(dest, { recursive: true });

let count = 0;
const walk = (dir) => {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walk(full);
      continue;
    }
    if (!entry.name.endsWith('.js')) continue;
    let code = fs.readFileSync(full, 'utf8');
    code = code.replaceAll("'../../", "'../").replaceAll('"../../', '"../').replaceAll('`../../', '`../');
    let name = entry.name;
    if (fs.existsSync(path.join(dest, name))) {
      name = `${path.basename(dir)}-${name}`;
    }
    fs.writeFileSync(path.join(dest, name), code);
    count++;
  }
};

if (!fs.existsSync(src)) {
  console.error('[LixeyBotz] Folder plugin/ tidak ditemukan.');
  process.exit(1);
}
walk(src);
console.log(`[LixeyBotz] ${count} plugin disiapkan dari plugin/<kategori>/`);
