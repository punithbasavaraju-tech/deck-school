// @vitest-environment node
import { expect, it } from 'vitest';
import { sortFiles } from './plugin.ts';

it('saves the app and Latin fonts at once, keeps music apart and leaves other alphabets out', () => {
  const app = [
    'assets/index-a.js',
    'assets/index-b.css',
    'assets/inter-latin-wght-normal-c.woff2',
    'assets/inter-latin-ext-wght-normal-d.woff2',
  ];
  expect(
    sortFiles([...app, 'index.html', 'assets/inter-greek-wght-normal-e.woff2', 'assets/one-f.mp3']),
  ).toEqual({ app, music: ['assets/one-f.mp3'] });
});
