// Hands An Inch of Candle to make.fun: the static game and its four pictures go to the output folder, then the
// unchanged kit library writes dossier.json from them. Node 22 with no packages and no network.
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
import { cpSync, mkdirSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError, type DossierCaps } from './vendor/makefun-game.ts';

const home = fileURLToPath(new URL('.', import.meta.url));
const output = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The limits the scorer itself applies, so an entry it would refuse fails here first.
const caps: DossierCaps = {
  text_max_bytes: 160 * 1024,
  screenshots: { max: 4, max_bytes: 256 * 1024 },
  game_max_files: 993,
  game_max_bytes: 48 * 1024 * 1024,
  game_path_max_bytes: 1000,
};

/** Name and size of every file handed in under a folder, for the note printed when something is refused. */
function inventory(folder: string): string[] {
  return readdirSync(join(output, folder), { recursive: true, encoding: 'utf8' })
    .map((name) => ({ name, info: statSync(join(output, folder, name)) }))
    .filter(({ info }) => info.isFile())
    .map(({ name, info }) => `  ${folder}/${name.replaceAll('\\', '/')}  ${info.size}`);
}

for (const folder of ['game', 'screenshots']) {
  mkdirSync(join(output, folder), { recursive: true });
  cpSync(join(home, folder), join(output, folder), { recursive: true });
}

try {
  const dossier = buildDossier(output, caps);
  writeFileSync(join(output, 'dossier.json'), dossier);
  console.log(`An Inch of Candle: dossier.json written from ${inventory('game').length} game files and ${inventory('screenshots').length} screenshots`);
} catch (refusal) {
  if (!(refusal instanceof DossierError)) throw refusal;
  console.error([refusal.message, ...inventory('screenshots'), ...inventory('game')].join('\n'));
  process.exitCode = 1;
}
