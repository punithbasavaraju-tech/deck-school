/**
 * Makes the four course tracks. Run with `npm run tracks` (needs ffmpeg).
 * Small mono copies and the shape of each track go into the app. Pass a folder to also get full-quality
 * stereo copies for DJUCED: `npm run tracks -- ~/Music/deck-school`.
 */
import { spawnSync } from 'node:child_process';
import { mkdirSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { peaksOf } from '../../src/features/practice-library/peaks.ts';
import { render } from './render.ts';
import { SONGS, type Song } from './songs.ts';
import { RATE, type Stereo } from './synth.ts';

const APP_FOLDER = resolve(import.meta.dirname, '../../src/content/tracks');

function encode(audio: Stereo, song: Song, file: string, options: readonly string[]) {
  const samples = new Float32Array(audio.length * 2);
  for (let i = 0; i < audio.length; i += 1) {
    samples[i * 2] = audio.left[i] ?? 0;
    samples[i * 2 + 1] = audio.right[i] ?? 0;
  }
  const tags = { title: song.title, artist: 'DECK SCHOOL', genre: 'House', TBPM: String(song.bpm) };
  const { status, stderr } = spawnSync(
    'ffmpeg',
    [
      ...['-y', '-loglevel', 'error', '-f', 'f32le', '-ar', String(RATE), '-ac', '2', '-i', '-'],
      ...Object.entries(tags).flatMap(([name, value]) => ['-metadata', `${name}=${value}`]),
      ...options,
      file,
    ],
    { input: Buffer.from(samples.buffer), maxBuffer: 1e9 },
  );
  if (status !== 0) throw new Error(`ffmpeg failed: ${String(stderr)}`);
  console.log(file);
}

const [fullFolder] = process.argv.slice(2);
mkdirSync(APP_FOLDER, { recursive: true });
if (fullFolder) mkdirSync(fullFolder, { recursive: true });
const peaks: Record<string, number[]> = {};
for (const song of SONGS) {
  const audio = render(song);
  encode(audio, song, join(APP_FOLDER, `${song.id}.mp3`), ['-ac', '1', '-b:a', '80k']);
  peaks[song.id] = peaksOf(audio.left);
  if (fullFolder) encode(audio, song, join(fullFolder, `${song.title}.mp3`), ['-b:a', '320k']);
}
writeFileSync(join(APP_FOLDER, 'peaks.json'), `${JSON.stringify(peaks)}\n`);
