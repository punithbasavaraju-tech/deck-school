// @vitest-environment node
import 'fake-indexeddb/auto';
import { afterEach, expect, it, vi } from 'vitest';
import { deviceTrackStorage as storage } from './trackStorage';
import type { OwnTrack } from './types';

const track: OwnTrack = {
  id: 'a',
  file: new Blob(['sound']),
  fileName: 'a.mp3',
  displayName: 'A',
  addedAt: '2026-12-23T00:00:00.000Z',
  peaks: [10, 100],
  bpm: 124,
};

afterEach(async () => {
  for (const index of [0, 1, 2, 3]) await storage.save(index, undefined);
});

it('keeps a track with its file, an emptied slot and a restored slot', async () => {
  await storage.save(1, track);
  await storage.save(2, 'empty');
  await storage.save(3, 'empty');
  await storage.save(3, undefined);
  const saved = await storage.load();
  expect(saved).toEqual([
    undefined,
    expect.objectContaining({ id: 'a', bpm: 124 }),
    'empty',
    undefined,
  ]);
  expect(await (saved[1] as OwnTrack).file.text()).toBe('sound');
});

it.each([4, -1, 0.5])('refuses to save in slot index %d', async (index) => {
  await expect(storage.save(index, track)).rejects.toThrow(RangeError);
  expect(await storage.load()).toHaveLength(4);
});

it('ignores a damaged record', async () => {
  await storage.save(0, { ...track, file: 'gone' } as unknown as OwnTrack);
  expect((await storage.load())[0]).toBeUndefined();
});

it('reports when the browser has no storage', async () => {
  vi.stubGlobal('indexedDB', {
    open: () => {
      throw new Error('blocked');
    },
  });
  await expect(storage.load()).rejects.toThrow('blocked');
  vi.unstubAllGlobals();
});
