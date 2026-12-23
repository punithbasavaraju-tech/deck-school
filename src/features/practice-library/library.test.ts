import { describe, expect, it } from 'vitest';
import { freeSlot, toSlots } from './library';
import { tempoAdvice, usablePair } from './pair';
import { peaksOf } from './peaks';
import { tappedBpm, withTap } from './tapTempo';
import type { OwnTrack, Slot } from './types';

const own = (bpm?: number): Slot => ({
  kind: 'own',
  track: { displayName: 'Mine', ...(bpm && { bpm }) } as OwnTrack,
});

describe('four slots', () => {
  it('never makes a fifth, even from damaged data', () => {
    expect(toSlots(['empty', 'empty', 'empty', 'empty', 'empty'])).toHaveLength(4);
    expect(freeSlot(toSlots([]))).toBeUndefined();
    expect(freeSlot(toSlots([undefined, undefined, 'empty', 'empty']))).toBe(2);
  });
});

describe('planning a pair', () => {
  it('replaces a choice that is no longer possible', () => {
    const slots = toSlots(['empty']);
    expect(usablePair(slots, [3, 1])).toEqual([3, 1]);
    expect(usablePair(slots, [0, 1])).toEqual([1, 2]);
    expect(usablePair(slots, [2, 2])).toEqual([1, 2]);
    expect(usablePair(toSlots(['empty', 'empty', 'empty']), undefined)).toBeUndefined();
  });

  it('moves the fader up to slow Deck B down, as on the MK2', () => {
    expect(tempoAdvice(own(120), own(126))).toEqual({
      kind: 'move',
      direction: 'up',
      percent: 4.8,
      wide: false,
    });
    expect(tempoAdvice(own(128), own(100))).toMatchObject({ direction: 'down', wide: true });
    expect(tempoAdvice(own(120), own(120))).toEqual({ kind: 'same' });
    expect(tempoAdvice(own(120), own())).toEqual({ kind: 'unknown', missing: ['Mine'] });
  });
});

describe('tapping the tempo', () => {
  it('needs a few taps, and starts again after a pause', () => {
    let taps: number[] = [];
    for (const time of [0, 500, 1000, 1500]) taps = withTap(taps, time);
    expect(tappedBpm(taps)).toBeUndefined();
    taps = withTap(taps, 2010);
    expect(tappedBpm(taps)).toBe(119);
    expect(withTap(taps, 9000)).toEqual([9000]);
  });
});

it('finds the shape of a sound, and copes with silence', () => {
  expect(peaksOf([0.1, -0.5, 0, 0.25], 2)).toEqual([100, 50]);
  expect(peaksOf(new Float32Array(100), 2)).toEqual([0, 0]);
});
