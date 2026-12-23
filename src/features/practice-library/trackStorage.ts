import { MAX_PRACTICE_TRACKS } from '../../config/product';
import type { OwnTrack, SavedSlot } from './types';

export interface TrackStorage {
  load: () => Promise<(SavedSlot | undefined)[]>;
  /** Keeps one slot. Without a value, the slot goes back to its course track. */
  save: (index: number, slot: SavedSlot | undefined) => Promise<void>;
}

const DATABASE = 'deck-school';
const STORE = 'practice-slots';

function result<T>(request: IDBRequest<T>): Promise<T> {
  return new Promise((resolve, reject) => {
    request.onsuccess = () => {
      resolve(request.result);
    };
    request.onerror = () => {
      reject(request.error ?? new Error('The browser storage failed.'));
    };
  });
}

function finished(transaction: IDBTransaction): Promise<void> {
  return new Promise((resolve, reject) => {
    transaction.oncomplete = () => {
      resolve();
    };
    // A full disk ends here, after the request itself has succeeded.
    transaction.onabort = () => {
      reject(transaction.error ?? new Error('The browser storage failed.'));
    };
  });
}

async function withDatabase<T>(work: (database: IDBDatabase) => Promise<T>): Promise<T> {
  const request = indexedDB.open(DATABASE, 1);
  request.onupgradeneeded = () => {
    request.result.createObjectStore(STORE);
  };
  const database = await result(request);
  try {
    return await work(database);
  } finally {
    database.close();
  }
}

const isNumber = (value: unknown) => typeof value === 'number' && Number.isFinite(value);

/** Saved data can be damaged or from another version, so an unknown shape counts as nothing saved. */
function parseSlot(value: unknown): SavedSlot | undefined {
  if (value === 'empty') return value;
  if (typeof value !== 'object' || value === null) return undefined;
  const track = value as Partial<Record<keyof OwnTrack, unknown>>;
  const usable =
    track.file instanceof Blob &&
    [track.id, track.fileName, track.displayName, track.addedAt].every(
      (text) => typeof text === 'string',
    ) &&
    Array.isArray(track.peaks) &&
    track.peaks.every(isNumber) &&
    [track.bpm, track.energy, track.durationSeconds].every(
      (number) => number === undefined || isNumber(number),
    );
  return usable ? (value as OwnTrack) : undefined;
}

/** Keeps the audio files in the browser on this device. Nothing is sent anywhere. */
export const deviceTrackStorage: TrackStorage = {
  load: () =>
    withDatabase(async (database) => {
      const store = database.transaction(STORE).objectStore(STORE);
      const values = await Promise.all(
        Array.from({ length: MAX_PRACTICE_TRACKS }, (_, index) =>
          result<unknown>(store.get(index)),
        ),
      );
      return values.map(parseSlot);
    }),

  async save(index, slot) {
    if (!Number.isInteger(index) || index < 0 || index >= MAX_PRACTICE_TRACKS)
      throw new RangeError(`There is no slot ${String(index + 1)}.`);
    await withDatabase(async (database) => {
      const transaction = database.transaction(STORE, 'readwrite');
      const done = finished(transaction);
      const store = transaction.objectStore(STORE);
      if (slot === undefined) store.delete(index);
      else store.put(slot, index);
      await done;
    });
  },
};
