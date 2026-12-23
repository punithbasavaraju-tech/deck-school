import { useEffect, useState } from 'react';
import { MUSIC_CACHE } from '../../config/offline';
import { COURSE_TRACKS } from '../../content/tracks';

const URLS = COURSE_TRACKS.map(({ url }) => url);

async function missing(): Promise<string[]> {
  const cache = await caches.open(MUSIC_CACHE);
  const saved = await Promise.all(URLS.map((url) => cache.match(url)));
  return URLS.filter((_, index) => !saved[index]);
}

type State = 'checking' | 'missing' | 'saving' | 'saved' | 'failed';

const WORDS: Record<State, string> = {
  checking: 'Checking what is saved…',
  missing: 'The course tracks are saved when you first play them. Or save all four now.',
  saving: 'Saving the tracks…',
  saved: 'The four course tracks are saved on this device.',
  failed: 'The tracks could not be saved. Check your internet and the free space on this device.',
};

/** Saves the course tracks ahead of time, for practice in a place without internet. */
export function OfflineMusic() {
  const [state, setState] = useState<State>('checking');

  useEffect(() => {
    let current = true;
    missing().then(
      (urls) => {
        if (current) setState(urls.length === 0 ? 'saved' : 'missing');
      },
      () => {
        if (current) setState('failed');
      },
    );
    return () => {
      current = false;
    };
  }, []);

  async function save() {
    setState('saving');
    try {
      const cache = await caches.open(MUSIC_CACHE);
      await cache.addAll(await missing());
      setState('saved');
    } catch {
      setState('failed');
    }
  }

  return (
    <>
      <p role="status">{WORDS[state]}</p>
      {(state === 'missing' || state === 'failed') && (
        <button type="button" className="button buttonQuiet" onClick={() => void save()}>
          Save the music, 9 MB
        </button>
      )}
    </>
  );
}
