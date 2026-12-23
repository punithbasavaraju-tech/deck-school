import { describe, expect, it } from 'vitest';
import {
  CONTROL_KEYS,
  controlAt,
  deckAt,
  type MixVersion,
  rampsFor,
  segmentsFor,
  SIDES,
} from '../features/mix-example/timeline';
import { findMixExample } from './mixExamples';
import { LESSONS } from './modules';
import { TRACK_BARS } from './tracks';

const versions = LESSONS.flatMap(({ id }) =>
  (findMixExample(id) ?? []).map((version): [string, MixVersion] => [
    `${id} ${version.label}`,
    version,
  ]),
);

describe('mixing examples', () => {
  it('gives every lesson an example', () => {
    expect(LESSONS.filter(({ id }) => !findMixExample(id))).toEqual([]);
  });

  it.each(versions)('%s is a playable mix', (_, version) => {
    expect(version.moves[0]?.at).toBe(0);
    expect(version.moves[0]?.say).toBeTruthy();
    const times = version.moves.map(({ at }) => at);
    expect(times).toEqual([...times].sort((a, b) => a - b));
    expect(times.every((at) => at < version.beats)).toBe(true);

    for (const key of CONTROL_KEYS) {
      const ramps = rampsFor(version, key);
      for (const [index, ramp] of ramps.entries()) {
        expect(ramp.to, key).toBeGreaterThanOrEqual(0);
        expect(ramp.to, key).toBeLessThanOrEqual(1);
        const next = ramps[index + 1];
        if (next) expect(ramp.end, `${key} overlaps`).toBeLessThanOrEqual(next.start);
      }
    }
    for (const side of SIDES) {
      const segments = segmentsFor(version, side);
      const plays = segments.some(({ playing }) => playing);
      expect(plays, `Deck ${side}`).toBe(side === 'A' || version.B !== undefined);
      for (let beat = 0; beat <= version.beats; beat += 1) {
        const deck = deckAt(version, segments, beat);
        expect(deck.beat).toBeGreaterThanOrEqual(0);
        expect(deck.beat).toBeLessThanOrEqual(TRACK_BARS * 4);
      }
    }
  });

  it('is silent for no more than a moment', () => {
    // Lesson 1.6 begins with the fader down on purpose. CUE lessons stop and start.
    const quiet = versions.filter(([name, version]) => {
      if (/lesson-(1-6|1-4|5-2|5-3) /.test(name)) return false;
      const decks = SIDES.map((side) => ({ side, segments: segmentsFor(version, side) }));
      for (let beat = 2; beat < version.beats; beat += 1) {
        const heard = decks.some(
          ({ side, segments }) =>
            deckAt(version, segments, beat).playing &&
            (controlAt(version, `${side}.volume`, beat) > 0.05 ||
              controlAt(version, `${side}.phones`, beat) > 0),
        );
        if (!heard) return true;
      }
      return false;
    });
    expect(quiet.map(([name]) => name)).toEqual([]);
  });

  /** How far apart the kicks of the two decks are, in beats, at the end of a version. */
  const gapAtEnd = (lessonId: string, index = 0) => {
    const version = findMixExample(lessonId)?.[index];
    if (!version) throw new Error(lessonId);
    const at = version.beats - 1;
    const [a, b] = SIDES.map((side) => deckAt(version, segmentsFor(version, side), at).beat);
    const gap = Math.abs(((a ?? 0) - (b ?? 0)) % 1);
    return Math.min(gap, 1 - gap);
  };

  it.each([
    ['lesson-1-1', 0],
    ['lesson-5-1', 0],
    ['lesson-6-1', 1],
    ['lesson-6-2', 0],
    ['lesson-6-3', 0],
    ['lesson-6-4', 0],
    ['lesson-6-5', 0],
    ['lesson-6-5', 1],
    ['lesson-6-6', 0],
    ['lesson-6-7', 0],
    ['lesson-9-7', 0],
  ])('%s, version %i, ends with the beats together', (lessonId, index) => {
    expect(gapAtEnd(lessonId, index)).toBeLessThan(0.03);
  });

  it.each([
    ['lesson-4-3', 1],
    ['lesson-4-4', 1],
    ['lesson-5-1', 1],
    ['lesson-6-1', 0],
    ['lesson-6-3', 1],
    ['lesson-12-7', 0],
  ])('%s, version %i, shows a mistake you can hear', (lessonId, index) => {
    expect(gapAtEnd(lessonId, index)).toBeGreaterThan(0.12);
  });
});
