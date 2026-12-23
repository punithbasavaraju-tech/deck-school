import { createHash } from 'node:crypto';
import { readdirSync, readFileSync } from 'node:fs';
import type { Plugin } from 'vite';
import { MUSIC_CACHE } from '../../src/config/offline.ts';

const PUBLIC = new URL('../../public/', import.meta.url);
const PUBLIC_FILES = readdirSync(PUBLIC, { withFileTypes: true })
  .filter((entry) => entry.isFile() && !entry.name.startsWith('.'))
  .map(({ name }) => name);
const WORKER = new URL('worker.js', import.meta.url);

/** What to save when the app is first opened. Fonts for other alphabets load only if needed. */
export function sortFiles(names: readonly string[]) {
  const music = names.filter((name) => name.endsWith('.mp3'));
  const app = names.filter(
    (name) => /\.(js|css)$/.test(name) || /-latin-(ext-)?wght.*\.woff2$/.test(name),
  );
  return { app, music };
}

/** Writes sw.js, which lets the release build open without internet. */
export function offline(): Plugin {
  return {
    name: 'deck-school-offline',
    apply: 'build',
    generateBundle: {
      order: 'post',
      handler(_, bundle) {
        const { app, music } = sortFiles(Object.keys(bundle));
        const files = ['./', ...app, ...PUBLIC_FILES];
        // Built names hold a hash. The page and the public files do not, so read those too.
        const version = createHash('sha256').update(files.join());
        const page = bundle['index.html'];
        if (page?.type !== 'asset') this.error('The offline worker needs index.html.');
        version.update(page.source).update(readFileSync(WORKER));
        for (const name of PUBLIC_FILES) version.update(readFileSync(new URL(name, PUBLIC)));

        const values = {
          APP_CACHE: `deck-school-app-${version.digest('hex').slice(0, 12)}`,
          MUSIC_CACHE,
          APP_FILES: files,
          MUSIC_FILES: music,
        };
        const constants = Object.entries(values)
          .map(([name, value]) => `const ${name} = ${JSON.stringify(value)};\n`)
          .join('');
        this.emitFile({
          type: 'asset',
          fileName: 'sw.js',
          source: constants + readFileSync(WORKER, 'utf8'),
        });
      },
    },
  };
}
