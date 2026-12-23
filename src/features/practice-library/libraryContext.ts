import { createContext, useContext } from 'react';
import type { Slot, TrackDetails } from './types';

export type AddResult = { ok: true; index: number } | { ok: false; message: string };

export interface LibraryContextValue {
  /** Always four slots. Undefined until the saved tracks are read. */
  slots: readonly Slot[] | undefined;
  /** Set when the browser would not open or keep the tracks. */
  problem: 'load' | 'save' | undefined;
  /** Adds to a free slot, and is refused when there is none. */
  addTrack: (file: File) => Promise<AddResult>;
  /** Puts a file into one slot, in place of what is there. */
  putTrack: (index: number, file: File) => Promise<AddResult>;
  editTrack: (index: number, details: TrackDetails) => void;
  removeTrack: (index: number) => void;
  restoreCourseTrack: (index: number) => void;
}

export const LibraryContext = createContext<LibraryContextValue | null>(null);

export function useLibrary(): LibraryContextValue {
  const value = useContext(LibraryContext);
  if (!value) throw new Error('useLibrary must be used inside LibraryProvider.');
  return value;
}
