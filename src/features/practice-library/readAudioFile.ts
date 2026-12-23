import { peaksOf } from './peaks';
import type { OwnTrack } from './types';

const MEGABYTE = 1024 * 1024;
const LARGEST_FILE = 200 * MEGABYTE;
/** Drawing a sound unpacks all of it into memory, which a phone cannot do for a long mix. */
const LONGEST_DRAWN = 15 * 60;
const GIVE_UP_AFTER = 20_000;

export type ReadResult = { ok: true; track: OwnTrack } | { ok: false; message: string };

/** Asks the browser to open the file, which is the only sure test that it can play it. */
function readDuration(file: Blob): Promise<number> {
  return new Promise((resolve, reject) => {
    const audio = document.createElement('audio');
    const url = URL.createObjectURL(file);
    const timer = setTimeout(() => {
      finish(() => {
        reject(new Error('The file took too long to open.'));
      });
    }, GIVE_UP_AFTER);
    function finish(answer: () => void) {
      clearTimeout(timer);
      audio.onloadedmetadata = null;
      audio.onerror = null;
      audio.removeAttribute('src');
      URL.revokeObjectURL(url);
      answer();
    }
    audio.onloadedmetadata = () => {
      const { duration } = audio;
      finish(() => {
        resolve(duration);
      });
    };
    audio.onerror = () => {
      finish(() => {
        reject(new Error('The browser cannot play this file.'));
      });
    };
    audio.preload = 'metadata';
    audio.src = url;
  });
}

async function readPeaks(file: Blob): Promise<number[]> {
  try {
    // A low sample rate keeps the unpacked sound small.
    const context = new OfflineAudioContext(1, 1, 8000);
    const buffer = await context.decodeAudioData(await file.arrayBuffer());
    return peaksOf(buffer.getChannelData(0));
  } catch {
    return [];
  }
}

function looksLikeAudio({ type }: File): boolean {
  // Phones often leave the type out, or give a general one.
  return type === '' || type === 'application/octet-stream' || type.startsWith('audio/');
}

/** Checks a chosen file and gets it ready for a slot, or says in plain words what is wrong. */
export async function readAudioFile(file: File): Promise<ReadResult> {
  const refuse = (message: string): ReadResult => ({ ok: false, message });
  if (!looksLikeAudio(file))
    return refuse(`"${file.name}" is not an audio file. Choose a song, such as an MP3 or WAV.`);
  if (file.size === 0)
    return refuse(`"${file.name}" is empty. Download or copy it again, then try once more.`);
  if (file.size > LARGEST_FILE)
    return refuse(
      `"${file.name}" is ${String(Math.round(file.size / MEGABYTE))} MB. The limit is ${String(LARGEST_FILE / MEGABYTE)} MB. An MP3 of the same song is much smaller.`,
    );

  let duration: number;
  try {
    duration = await readDuration(file);
  } catch {
    return refuse(
      `This browser cannot play "${file.name}". It may be damaged, protected or in a format the browser does not know. Try an MP3.`,
    );
  }
  const known = Number.isFinite(duration) && duration > 0;
  return {
    ok: true,
    track: {
      id: crypto.randomUUID(),
      file,
      fileName: file.name,
      displayName:
        file.name
          .replace(/\.[^.]+$/, '')
          .replaceAll('_', ' ')
          .trim() || file.name,
      addedAt: new Date().toISOString(),
      ...(known && { durationSeconds: duration }),
      peaks: known && duration <= LONGEST_DRAWN ? await readPeaks(file) : [],
    },
  };
}
