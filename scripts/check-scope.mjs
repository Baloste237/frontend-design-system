// Échoue si l'ancien scope @design-system réapparaît dans un fichier suivi par Git.
import { execSync } from 'node:child_process';
import { readFileSync } from 'node:fs';

const files = execSync('git ls-files', { encoding: 'utf8' })
  .split('\n')
  .filter((f) => f && f !== 'pnpm-lock.yaml' && !f.endsWith('check-scope.mjs'));

const offenders = files.filter((f) => {
  try {
    return readFileSync(f, 'utf8').includes('@design-system/');
  } catch {
    return false;
  }
});

if (offenders.length) {
  console.error('Ancien scope @design-system/ détecté dans :\n' + offenders.map((f) => ' - ' + f).join('\n'));
  process.exit(1);
}
console.log('Scope OK : aucune occurrence de @design-system/.');
