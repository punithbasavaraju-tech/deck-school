import { type ReactNode, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { freeSlot, LIBRARY_FULL, sameFile, toSlots, withSlot } from './library';
import { type AddResult, LibraryContext, type LibraryContextValue } from './libraryContext';
import { readAudioFile } from './readAudioFile';
import type { TrackStorage } from './trackStorage';
import type { SavedSlot, Slot } from './types';

interface Props {
  storage: TrackStorage;
  children: ReactNode;
}

/** The only way to change the practice library, so its limit of four holds everywhere. */
export function LibraryProvider({ storage, children }: Props) {
  const [slots, setSlots] = useState<readonly Slot[]>();
  const [problem, setProblem] = useState<LibraryContextValue['problem']>();
  // Reading a file takes a while, so changes start from the newest slots and not from a render.
  const latest = useRef<readonly Slot[]>([]);

  const show = useCallback((next: readonly Slot[]) => {
    latest.current = next;
    setSlots(next);
  }, []);

  useEffect(() => {
    let current = true;
    storage.load().then(
      (saved) => {
        if (current) show(toSlots(saved));
      },
      () => {
        if (!current) return;
        show(toSlots([]));
        setProblem('load');
      },
    );
    return () => {
      current = false;
    };
  }, [storage, show]);

  const change = useCallback(
    async (index: number, saved: SavedSlot | undefined) => {
      const [slot] = toSlots([]).slice(index, index + 1);
      if (!slot) return;
      const next: Slot =
        saved === undefined
          ? slot
          : saved === 'empty'
            ? { kind: 'empty' }
            : { kind: 'own', track: saved };
      show(withSlot(latest.current, index, next));
      try {
        await storage.save(index, saved);
        setProblem(undefined);
      } catch {
        // The track still works until the page closes, and the page says so.
        setProblem('save');
      }
    },
    [storage, show],
  );

  const putTrack = useCallback(
    async (index: number, file: File): Promise<AddResult> => {
      const read = await readAudioFile(file);
      if (!read.ok) return read;
      if (sameFile(latest.current, read.track))
        return { ok: false, message: `"${file.name}" is already in your library.` };
      await change(index, read.track);
      return { ok: true, index };
    },
    [change],
  );

  const value = useMemo<LibraryContextValue>(
    () => ({
      slots,
      problem,
      putTrack,
      addTrack: async (file) => {
        const index = freeSlot(latest.current);
        if (index === undefined) return { ok: false, message: LIBRARY_FULL };
        return putTrack(index, file);
      },
      editTrack: (index, details) => {
        const slot = latest.current[index];
        if (slot?.kind === 'own') void change(index, { ...slot.track, ...details });
      },
      removeTrack: (index) => {
        void change(index, 'empty');
      },
      restoreCourseTrack: (index) => {
        void change(index, undefined);
      },
    }),
    [slots, problem, putTrack, change],
  );
  return <LibraryContext value={value}>{children}</LibraryContext>;
}
