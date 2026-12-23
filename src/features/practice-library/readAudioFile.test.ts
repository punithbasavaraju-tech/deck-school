import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import { readAudioFile } from './readAudioFile';

/** Stands in for the browser's player, which jsdom does not have. */
function browserPlays(seconds: number | undefined) {
  vi.spyOn(HTMLMediaElement.prototype, 'src', 'set').mockImplementation(function (
    this: HTMLMediaElement,
  ) {
    Object.defineProperty(this, 'duration', { value: seconds });
    queueMicrotask(() => {
      this.dispatchEvent(new Event(seconds === undefined ? 'error' : 'loadedmetadata'));
    });
  });
}

beforeEach(() => {
  URL.createObjectURL = vi.fn(() => 'blob:test');
  URL.revokeObjectURL = vi.fn();
});
afterEach(() => {
  vi.restoreAllMocks();
});

it('names the track after the file and reads its length', async () => {
  browserPlays(200);
  const read = await readAudioFile(new File(['x'], 'My_first song.mp3', { type: 'audio/mpeg' }));
  expect(read).toMatchObject({
    ok: true,
    track: { displayName: 'My first song', durationSeconds: 200, peaks: [] },
  });
  expect(read.ok && read.track).not.toHaveProperty('bpm');
});

it('accepts a file without a known length', async () => {
  browserPlays(Infinity);
  const read = await readAudioFile(new File(['x'], 'live.webm'));
  expect(read.ok && read.track.durationSeconds).toBeUndefined();
  expect(read.ok).toBe(true);
});

it.each([
  [new File(['x'], 'cat.png', { type: 'image/png' }), /not an audio file/],
  [new File([], 'none.mp3', { type: 'audio/mpeg' }), /is empty/],
  [new File(['x'], 'broken.mp3', { type: 'audio/mpeg' }), /cannot play "broken.mp3"/],
])('explains what is wrong with a file', async (file, message) => {
  browserPlays(undefined);
  expect(await readAudioFile(file)).toEqual({
    ok: false,
    message: expect.stringMatching(message) as string,
  });
});

it('refuses a very large file before opening it', async () => {
  const file = new File(['x'], 'set.wav', { type: 'audio/wav' });
  Object.defineProperty(file, 'size', { value: 300 * 1024 * 1024 });
  const read = await readAudioFile(file);
  expect(read).toEqual({
    ok: false,
    message: expect.stringMatching(/300 MB.*limit is 200 MB/) as string,
  });
});
