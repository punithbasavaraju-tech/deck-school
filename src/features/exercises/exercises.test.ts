import { describe, expect, it } from 'vitest';
import { beatGap, bpmFromTaps, guideArrows, judgeTap } from './judge';
import { deckLevel, MIXER_START, MIXER_TASKS, type MixerGoal, type MixerState } from './mixer';
import { PAD_MODES, type PadMode, padsWithHotCues } from './pads';
import { shuffled } from './shuffled';

describe('tapping', () => {
  it('says how early or late a tap is', () => {
    expect(judgeTap(4.1, 1)).toBeCloseTo(0.1);
    expect(judgeTap(3.9, 1)).toBeCloseTo(-0.1);
    expect(judgeTap(5, 4)).toBe(1);
    expect(judgeTap(15.8, 16)).toBeCloseTo(-0.2);
  });

  it('works out the BPM from the taps', () => {
    expect(bpmFromTaps([0, 0.5, 1, 1.5])).toBe(120);
    expect(bpmFromTaps([1])).toBe(0);
  });
});

describe('beatmatching', () => {
  it('measures the gap the short way round', () => {
    expect(beatGap(0.9, 1.1)).toBeCloseTo(0.2);
    expect(beatGap(1.1, 0.9)).toBeCloseTo(-0.2);
    expect(beatGap(0, 7)).toBe(0);
  });

  it('shows no arrows once both decks match', () => {
    expect(Object.values(guideArrows(124, 124, 0))).not.toContain(true);
  });

  it('points one tempo arrow at a time', () => {
    const fast = guideArrows(124, 127, 0);
    const slow = guideArrows(124, 121, 0);
    expect([fast.tempoUp, fast.tempoDown]).toEqual([true, false]);
    expect([slow.tempoUp, slow.tempoDown]).toEqual([false, true]);
  });
});

describe('mixer', () => {
  it('plays both decks in the middle and one at each end', () => {
    const both = { ...MIXER_START, B: { ...MIXER_START.B, volume: 0.8 } };
    expect(deckLevel(both, 'A')).toBe(0.8);
    expect(deckLevel(both, 'B')).toBe(0.8);
    expect(deckLevel({ ...both, crossfader: 1 }, 'A')).toBe(0);
    expect(deckLevel({ ...both, crossfader: 0 }, 'B')).toBe(0);
  });
});

describe('mixer tasks', () => {
  /** Tries every single control, then pairs, at each useful position. */
  function solve(state: MixerState, { done }: MixerGoal, depth: number): MixerState | undefined {
    const moves = [0, 0.4, 0.5, 0.85, 1].flatMap((value) => [
      ...(['A', 'B'] as const).flatMap((channel) =>
        (['gain', 'high', 'mid', 'low', 'filter', 'volume'] as const).map((knob) => ({
          ...state,
          [channel]: { ...state[channel], [knob]: value },
        })),
      ),
      { ...state, crossfader: value },
    ]);
    const sources = (['A', 'B', 'master'] as const).map((source) => ({
      ...state,
      phones: { ...state.phones, [source]: !state.phones[source] },
    }));
    const next = [...moves, ...sources];
    const found = next.find(done);
    if (found || depth === 1) return found;
    for (const candidate of next) {
      const deeper = solve(candidate, { say: '', done }, depth - 1);
      if (deeper) return deeper;
    }
    return undefined;
  }

  it.each(Object.entries(MIXER_TASKS))('%s can be finished, one move at a time', (_, task) => {
    const { A, B, crossfader }: { A?: object; B?: object; crossfader?: number } =
      'start' in task ? task.start : {};
    let state: MixerState = {
      ...MIXER_START,
      A: { ...MIXER_START.A, ...A },
      B: { ...MIXER_START.B, ...B },
      crossfader: crossfader ?? MIXER_START.crossfader,
    };
    for (const goal of task.goals) {
      expect(goal.done(state), `already done: ${goal.say}`).toBe(false);
      const solved = solve(state, goal, 1) ?? solve(state, goal, 3);
      expect(solved, `cannot be done: ${goal.say}`).toBeDefined();
      if (solved) state = solved;
    }
  });
});

describe('pads', () => {
  it('names eight pads and asks only for pads that exist', () => {
    for (const mode of Object.values<PadMode>(PAD_MODES)) {
      expect(mode.labels).toHaveLength(8);
      expect(mode.cues).toHaveLength(8);
      expect(mode.goals.flatMap(({ pads }) => pads).every((pad) => pad >= 0 && pad < 8)).toBe(true);
    }
  });

  it('saves a hot cue on one pad only', () => {
    expect(padsWithHotCues([undefined, 8], 0, 4)).toEqual([4, 8]);
  });
});

it('never shows an ordering task already solved', () => {
  for (const words of [
    ['a', 'b'],
    ['a', 'b', 'c', 'd', 'e'],
    ['Soft', 'Side', 'Night', 'Main'],
  ]) {
    expect([...shuffled(words)].sort()).toEqual([...words].sort());
    expect(shuffled(words)).not.toEqual(words);
  }
});
