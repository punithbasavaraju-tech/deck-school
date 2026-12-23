import { MAX_PRACTICE_TRACKS } from '../../config/product';
import { COURSE_TRACKS } from '../../content/tracks';
import type { OwnTrack, SavedSlot, Slot } from './types';

export const LIBRARY_FULL =
  'Your practice library is limited to four tracks. Remove or replace a track before adding another.';

/** Builds the library. It has exactly four slots, whatever was saved. */
export function toSlots(saved: readonly (SavedSlot | undefined)[]): Slot[] {
  return COURSE_TRACKS.slice(0, MAX_PRACTICE_TRACKS).map((track, index) => {
    const kept = saved[index];
    if (kept === undefined) return { kind: 'course', track };
    return kept === 'empty' ? { kind: 'empty' } : { kind: 'own', track: kept };
  });
}

/** The slot a new track goes into, or undefined when the library is full. */
export function freeSlot(slots: readonly Slot[]): number | undefined {
  const index = slots.findIndex(({ kind }) => kind === 'empty');
  return index === -1 ? undefined : index;
}

/** Changes one slot. Slots are never added, so there can be no fifth track. */
export function withSlot(slots: readonly Slot[], index: number, slot: Slot): Slot[] {
  return slots.map((old, position) => (position === index ? slot : old));
}

export function nameOf(slot: Slot | undefined): string | undefined {
  if (slot?.kind === 'own') return slot.track.displayName;
  return slot?.kind === 'course' ? slot.track.title : undefined;
}

export function bpmOf(slot: Slot | undefined): number | undefined {
  return slot && slot.kind !== 'empty' ? slot.track.bpm : undefined;
}

export function sameFile(slots: readonly Slot[], { fileName, file }: OwnTrack): boolean {
  return slots.some(
    (slot) =>
      slot.kind === 'own' && slot.track.fileName === fileName && slot.track.file.size === file.size,
  );
}
