// Copie les fichiers CSS/SCSS de src/ vers dist/ (tsc ne copie que le code compilé).
// Usage : node ../../scripts/copy-assets.mjs  (depuis le dossier d'un paquet)
import { cpSync, mkdirSync, readdirSync, statSync } from 'node:fs';
import { dirname, join, relative } from 'node:path';

const srcDir = join(process.cwd(), 'src');
const outDir = join(process.cwd(), 'dist');
let copied = 0;

const walk = (dir) => {
  for (const name of readdirSync(dir)) {
    const full = join(dir, name);
    if (statSync(full).isDirectory()) walk(full);
    else if (/\.s?css$/.test(name)) {
      const target = join(outDir, relative(srcDir, full));
      mkdirSync(dirname(target), { recursive: true });
      cpSync(full, target);
      copied += 1;
    }
  }
};

walk(srcDir);
console.log(`${copied} fichier(s) CSS/SCSS copié(s) dans dist/`);
