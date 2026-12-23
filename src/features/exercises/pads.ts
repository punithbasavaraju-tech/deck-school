interface PadGoal {
  say: string;
  /** Any of these pads will do, counted from 0. The first one is lit. */
  pads: readonly number[];
  action?: 'press' | 'delete';
}

export interface PadMode {
  intro: string;
  /** Which of the four mode buttons opens it, counted from 0. */
  button: number;
  shifted?: boolean;
  labels: readonly string[];
  /** Beat of each saved hot cue. */
  cues: readonly (number | undefined)[];
  goals: readonly PadGoal[];
}

const EMPTY: readonly undefined[] = Array.from({ length: 8 }, () => undefined);
const CUED = [0, 32, 64, 80, undefined, undefined, undefined, undefined];
const ANY = [0, 1, 2, 3, 4, 5, 6, 7];

export const PAD_MODES = {
  empty: {
    intro: 'These eight pads start empty. Save places in the track, then jump to them.',
    button: 0,
    labels: ANY.map(String),
    cues: EMPTY,
    goals: [
      { say: 'Tap pad 1 on a "one" to save that place.', pads: [0] },
      { say: 'Wait for the music to change, then save a second place on pad 2.', pads: [1] },
      { say: 'Tap pad 1 again. The track jumps back.', pads: [0] },
      { say: 'Tap pad 2 to jump forward.', pads: [1] },
      { say: 'Delete pad 2: hold SHIFT, then tap pad 2.', pads: [1], action: 'delete' },
    ],
  },
  hotCue: {
    intro: 'Four hot cues are saved. Jump between them in time. Press just as light 1 comes on.',
    button: 0,
    labels: ANY.map(String),
    cues: CUED,
    goals: [
      { say: 'On a "one", tap pad 1 to go back to the start.', pads: [0] },
      { say: 'After four bars, tap pad 1 again. You have just made the intro longer.', pads: [0] },
      { say: 'Jump to pad 2. The bass is in.', pads: [1] },
      { say: 'Jump to pad 3, the breakdown.', pads: [2] },
      { say: 'Jump to pad 4, the drop.', pads: [3] },
    ],
  },
  loopRoll: {
    intro: 'Hold a pad to repeat a tiny piece. Let go and the song carries on in time.',
    button: 1,
    labels: ['1/16', '1/8', '1/4', '1/2', '1 beat', '2 beats', '4 beats', '8 beats'],
    cues: EMPTY,
    goals: [
      { say: 'Hold pad 5 for a few beats, then let go.', pads: [4] },
      { say: 'Hold pad 4. The repeat is twice as fast.', pads: [3] },
      { say: 'Hold pad 3. Faster again.', pads: [2] },
      { say: 'Now build up to a drop. Hold pad 5 in the last bar.', pads: [4] },
      { say: 'Then pad 4.', pads: [3] },
      { say: 'Then pad 3, and let go on the "one".', pads: [2] },
    ],
  },
  slicer: {
    intro: 'A bar is cut into eight slices. Hold a pad to repeat its slice.',
    button: 2,
    labels: ANY.map((pad) => `slice ${String(pad + 1)}`),
    cues: EMPTY,
    goals: [
      { say: 'Hold pad 1. Do you hear a kick?', pads: [0] },
      { say: 'Hold pad 3. What sound is in this slice?', pads: [2] },
      { say: 'Make a pattern. Tap pad 1.', pads: [0] },
      { say: 'Pad 1 again.', pads: [0] },
      { say: 'Pad 3.', pads: [2] },
      { say: 'And pad 1 to finish.', pads: [0] },
    ],
  },
  sampler: {
    intro: 'Play short sounds over the track. Less is more.',
    button: 3,
    labels: ['kick', 'clap', 'hat', 'note', 'note', 'note', 'note', 'low note'],
    cues: EMPTY,
    goals: [
      { say: 'Tap pad 2 on beats 2 and 4. Start with one tap.', pads: [1] },
      { say: 'Tap pad 2 again, on the next 2 or 4.', pads: [1] },
      { say: 'Tap pad 4 once, on the "one".', pads: [3] },
      { say: 'Try any other pad, on the "one" of a new phrase.', pads: [4, 5, 6, 7] },
    ],
  },
  toneplay: {
    intro:
      'One note, eight pitches. Pad 1 is the original. Follow the numbers on your own screen for pads 5 to 8.',
    button: 0,
    shifted: true,
    labels: ['original', '+1', '+2', '+3', 'lower', 'lower', 'lower', 'lower'],
    cues: EMPTY,
    goals: [
      { say: 'Tap pad 1, the original note.', pads: [0] },
      { say: 'Tap pad 2. A little higher.', pads: [1] },
      { say: 'Tap pad 4. Higher again.', pads: [3] },
      { say: 'Tap any pad from 5 to 8. Lower.', pads: [4, 5, 6, 7] },
      { say: 'Play a tune. Start with pad 1.', pads: [0] },
      { say: 'Pad 3.', pads: [2] },
      { say: 'Pad 2 to finish.', pads: [1] },
    ],
  },
  padFx: {
    intro: 'The top row switches effects on and off. Always switch off what you switch on.',
    button: 1,
    shifted: true,
    labels: ['effect 1', 'effect 2', 'effect 3', 'show FX', 'next 1', 'next 2', 'next 3', 'unused'],
    cues: EMPTY,
    goals: [
      { say: 'Tap pad 1. This effect is an echo.', pads: [0] },
      { say: 'Tap pad 1 again to switch it off.', pads: [0] },
      { say: 'Tap pad 2. This one is a reverb.', pads: [1] },
      { say: 'Switch it off.', pads: [1] },
      { say: 'Tap pad 3 for a gate.', pads: [2] },
      { say: 'Switch it off.', pads: [2] },
    ],
  },
  slicerLoop: {
    intro: 'The same slices keep coming round, so you can learn where each sound is.',
    button: 2,
    shifted: true,
    labels: ANY.map((pad) => `slice ${String(pad + 1)}`),
    cues: EMPTY,
    goals: [
      { say: 'Hold pad 1. This slice has the kick.', pads: [0] },
      { say: 'Hold pad 3. This slice adds the clap.', pads: [2] },
      { say: 'Play a beat: pad 1.', pads: [0] },
      { say: 'Pad 3.', pads: [2] },
      { say: 'Pad 1.', pads: [0] },
      { say: 'Pad 3. That is a drum pattern.', pads: [2] },
    ],
  },
  beatJump: {
    intro: 'Jump by an exact number of beats. The rhythm should never stumble.',
    button: 3,
    shifted: true,
    labels: ['back 1', 'on 1', 'back 2', 'on 2', 'back 4', 'on 4', 'back 8', 'on 8'],
    cues: EMPTY,
    goals: [
      { say: 'Tap pad 6 to go on four beats. Watch the bar number.', pads: [5] },
      { say: 'Tap pad 5 to come back.', pads: [4] },
      { say: 'Skip eight bars with pad 8. This is the first tap of four.', pads: [7] },
      { say: 'Second tap.', pads: [7] },
      { say: 'Third tap.', pads: [7] },
      { say: 'Fourth tap. Eight bars gone.', pads: [7] },
    ],
  },
} satisfies Record<string, PadMode>;

export type PadModeName = keyof typeof PAD_MODES;

export function padsWithHotCues(
  cues: readonly (number | undefined)[],
  pad: number,
  beat: number,
): (number | undefined)[] {
  return cues.map((value, index) => (index === pad ? beat : value));
}
