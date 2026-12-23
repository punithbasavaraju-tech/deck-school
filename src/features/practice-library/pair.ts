import { bpmOf, nameOf } from './library';
import type { Slot } from './types';

/** Two slots: the track for Deck A, then the one for Deck B. */
export type Pair = readonly [a: number, b: number];

const PAIR_KEY = 'deck-school:pair';

export function loadPair(): Pair | undefined {
  try {
    const saved: unknown = JSON.parse(localStorage.getItem(PAIR_KEY) ?? 'null');
    if (!Array.isArray(saved)) return undefined;
    const [a, b] = saved as unknown[];
    return typeof a === 'number' && typeof b === 'number' ? [a, b] : undefined;
  } catch {
    return undefined;
  }
}

export function savePair(pair: Pair) {
  try {
    localStorage.setItem(PAIR_KEY, JSON.stringify(pair));
  } catch {
    // Only a convenience: the page then starts with the first two tracks.
  }
}

/** The chosen pair where it still has two different tracks, else the first two. */
export function usablePair(slots: readonly Slot[], wanted: Pair | undefined): Pair | undefined {
  const filled = slots.flatMap((slot, index) => (slot.kind === 'empty' ? [] : [index]));
  if (wanted && wanted[0] !== wanted[1] && wanted.every((index) => filled.includes(index)))
    return wanted;
  const [a, b] = filled;
  return a !== undefined && b !== undefined ? [a, b] : undefined;
}

export type TempoAdvice =
  | { kind: 'unknown'; missing: string[] }
  | { kind: 'same' }
  | { kind: 'move'; direction: 'up' | 'down'; percent: number; wide: boolean };

/** Above this, a track starts to sound wrong, and the fader may not reach that far. */
const WIDE_PERCENT = 6;

/** How to bring Deck B to the speed of Deck A. On the MK2, up is slower. */
export function tempoAdvice(a: Slot | undefined, b: Slot | undefined): TempoAdvice {
  const bpmA = bpmOf(a);
  const bpmB = bpmOf(b);
  if (!bpmA || !bpmB) {
    const missing = [a, b].filter((slot) => !bpmOf(slot)).map((slot) => nameOf(slot) ?? '');
    return { kind: 'unknown', missing };
  }
  const change = (bpmA / bpmB - 1) * 100;
  if (Math.abs(change) < 0.05) return { kind: 'same' };
  const percent = Math.round(Math.abs(change) * 10) / 10;
  return {
    kind: 'move',
    direction: change < 0 ? 'up' : 'down',
    percent,
    wide: percent > WIDE_PERCENT,
  };
}
