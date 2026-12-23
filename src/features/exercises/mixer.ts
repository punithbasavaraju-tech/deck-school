import type { Tone } from './sound/Studio';

export type Channel = 'A' | 'B';
export type Knob = Exclude<keyof Tone, 'volume'>;
export type PhoneSource = Channel | 'master';

export interface MixerState {
  A: Tone;
  B: Tone;
  /** 0 is fully left, 1 is fully right. */
  crossfader: number;
  phones: Record<PhoneSource, boolean>;
}

export type MixerControl = Knob | 'volume' | 'crossfader' | 'phones' | 'meters';

const FLAT: Tone = { gain: 0.5, high: 0.5, mid: 0.5, low: 0.5, filter: 0.5, volume: 0.8 };

export const MIXER_START: MixerState = {
  A: FLAT,
  B: { ...FLAT, volume: 0 },
  crossfader: 0.5,
  phones: { A: false, B: false, master: false },
};

/** Both decks are heard in the middle, and only one at each end. */
export function deckLevel(state: MixerState, channel: Channel): number {
  const side = channel === 'A' ? 1 - state.crossfader : state.crossfader;
  return state[channel].volume * Math.min(1, side * 2);
}

const loud = (value: number) => value >= 0.7;
const quiet = (value: number) => value <= 0.1;
export const centred = (value: number) => Math.abs(value - 0.5) <= 0.08;
const cut = (value: number) => value <= 0.15;

export interface MixerGoal {
  say: string;
  done: (state: MixerState) => boolean;
}

const goal = (say: string, done: MixerGoal['done']): MixerGoal => ({ say, done });
const flat = (tone: Tone) =>
  [tone.high, tone.mid, tone.low, tone.filter].every((value) => centred(value));

interface MixerTask {
  intro: string;
  show: readonly MixerControl[];
  start?: Partial<Record<Channel, Partial<Tone>>> & { crossfader?: number };
  goals: readonly MixerGoal[];
}

const bringInB = goal('Raise the Deck B channel fader to the top.', (s) => loud(s.B.volume));
const takeOutA = goal('Lower the Deck A channel fader all the way.', (s) => quiet(s.A.volume));
const swap = [
  goal('Get ready: turn LOW down on Deck A on the next "one".', (s) => cut(s.A.low)),
  goal('Turn LOW on Deck B back to the centre. Deck B now has the bass.', (s) => centred(s.B.low)),
];
const resetA = goal('Reset Deck A: every knob back to the centre.', (s) => flat(s.A));

export const MIXER_TASKS = {
  tour: {
    intro: 'This works like the middle of your controller. Follow each instruction and listen.',
    show: ['gain', 'high', 'mid', 'low', 'filter', 'volume', 'crossfader'],
    start: { A: { volume: 0 } },
    goals: [
      goal('Raise the Deck A channel fader. The music fades in.', (s) => loud(s.A.volume)),
      goal('Turn LOW down on Deck A. The bass goes.', (s) => cut(s.A.low)),
      goal('Turn it back to the centre.', (s) => centred(s.A.low)),
      goal('Turn the Deck A filter to the right. The sound gets thin.', (s) => s.A.filter > 0.85),
      goal('Turn the filter back to the centre.', (s) => centred(s.A.filter)),
      goal('Slide the crossfader fully right. Deck A goes silent.', (s) => s.crossfader > 0.95),
    ],
  },
  fade: {
    intro: 'Fade from Deck A to Deck B. Move slowly and count the beats.',
    show: ['volume', 'meters'],
    goals: [
      bringInB,
      takeOutA,
      goal('Now go back. Raise the Deck A channel fader.', (s) => loud(s.A.volume)),
      goal('Lower the Deck B channel fader.', (s) => quiet(s.B.volume)),
    ],
  },
  crossfade: {
    intro: 'Both channel faders are up. Use only the crossfader.',
    show: ['volume', 'crossfader'],
    start: { B: { volume: 0.8 }, crossfader: 0 },
    goals: [
      goal('Slide to the middle. You hear both decks.', (s) => centred(s.crossfader)),
      goal('Slide fully right. Only Deck B is left.', (s) => s.crossfader > 0.95),
      goal('Cut back to the left in one quick move.', (s) => s.crossfader < 0.05),
      goal('Lower the Deck A channel fader. Now nothing plays.', (s) => quiet(s.A.volume)),
      goal(
        'Raise it, and return the crossfader to the middle.',
        (s) => loud(s.A.volume) && centred(s.crossfader),
      ),
    ],
  },
  gain: {
    intro: 'Deck B was recorded too quietly. Match the two levels with GAIN.',
    show: ['gain', 'volume', 'crossfader', 'meters'],
    start: { A: { gain: 0.5 }, B: { gain: 0.15, volume: 0.8 }, crossfader: 0 },
    goals: [
      goal(
        'Listen to Deck A, then slide the crossfader fully right to hear Deck B.',
        (s) => s.crossfader > 0.95,
      ),
      goal('Deck B is much quieter. Turn its GAIN up to the centre.', (s) => centred(s.B.gain)),
      goal('Slide back to the left. The volume should hardly change.', (s) => s.crossfader < 0.05),
    ],
  },
  meters: {
    intro: 'Watch the meters. Two decks together are louder than one.',
    show: ['volume', 'gain', 'meters'],
    goals: [
      goal('Raise the Deck B channel fader and watch the master climb.', (s) => loud(s.B.volume)),
      goal('Turn GAIN up on Deck B until the master meter is red.', (s) => s.B.gain > 0.8),
      goal('Too much. Turn that GAIN back to the centre.', (s) => centred(s.B.gain)),
      goal('Make more room: lower Deck A to about half.', (s) => s.A.volume <= 0.45),
    ],
  },
  clipping: {
    intro: 'Hear what too much level does, then fix it. Keep your volume low.',
    show: ['gain', 'low', 'volume', 'meters'],
    goals: [
      goal(
        'Turn GAIN on Deck A almost fully up. Listen for the harsh sound.',
        (s) => s.A.gain > 0.9,
      ),
      goal('Turn GAIN back to the centre. The sound clears.', (s) => centred(s.A.gain)),
      goal('Turn LOW on Deck A fully up. The meter jumps again.', (s) => s.A.low > 0.9),
      goal('Return LOW to the centre.', (s) => centred(s.A.low)),
    ],
  },
  phones: {
    intro: 'Choose what your headphones hear. Read the two lines to check yourself.',
    show: ['volume', 'phones'],
    goals: [
      goal(
        'Deck A is playing to the room. Preview Deck B: press its headphone button.',
        (s) => s.phones.B && !s.phones.A,
      ),
      goal('Hear both decks in your headphones.', (s) => s.phones.A && s.phones.B),
      goal(
        'Hear only the full mix: use the MASTER button and switch the decks off.',
        (s) => s.phones.master && !s.phones.A && !s.phones.B,
      ),
      goal('Bring Deck B into the room with its channel fader.', (s) => loud(s.B.volume)),
    ],
  },
  bands: {
    intro: 'Take one song apart. Hear what lives in LOW, MID and HIGH.',
    show: ['high', 'mid', 'low'],
    goals: [
      goal(
        'Turn MID and HIGH on Deck A all the way down. Only the bass and kick are left.',
        (s) => cut(s.A.mid) && cut(s.A.high),
      ),
      goal(
        'Bring MID back and turn LOW down. Now you hear the melody.',
        (s) => centred(s.A.mid) && cut(s.A.low),
      ),
      goal(
        'Bring HIGH back and turn MID down. Now you hear the hi-hats.',
        (s) => centred(s.A.high) && cut(s.A.mid),
      ),
      goal('Return all three to the centre.', (s) => flat(s.A)),
    ],
  },
  bass: {
    intro: 'Two bass lines are fighting. Hear the mud, then clean it up.',
    show: ['low', 'volume', 'meters'],
    goals: [
      goal('Raise the Deck B channel fader. Listen to the bass get muddy.', (s) =>
        loud(s.B.volume),
      ),
      goal('Turn LOW down on Deck B. The mix clears.', (s) => cut(s.B.low)),
      goal('Swap: turn LOW down on Deck A.', (s) => cut(s.A.low)),
      goal('Bring LOW on Deck B back to the centre.', (s) => centred(s.B.low)),
    ],
  },
  space: {
    intro: 'Two melodies are playing at once. Make space for one of them.',
    show: ['high', 'mid', 'low', 'volume'],
    start: { B: { volume: 0.8, low: 0 } },
    goals: [
      goal('Turn MID down on Deck B until the Deck A melody is clear.', (s) => s.B.mid <= 0.3),
      goal('Soften HIGH on Deck B, so the hi-hats do not hiss.', (s) => s.B.high <= 0.35),
      goal(
        'Bring MID and HIGH on Deck B back to the centre.',
        (s) => centred(s.B.mid) && centred(s.B.high),
      ),
    ],
  },
  swap: {
    intro: 'The bass swap. Count the lights and turn on the "one".',
    show: ['low', 'volume', 'meters'],
    start: { B: { low: 0 } },
    goals: [bringInB, ...swap, takeOutA, resetA],
  },
  filter: {
    intro: 'Sweep the filter both ways and find the centre again.',
    show: ['filter'],
    goals: [
      goal(
        'Turn the Deck A filter slowly to the left. The sound goes dull.',
        (s) => s.A.filter < 0.15,
      ),
      goal('Back to the centre.', (s) => centred(s.A.filter)),
      goal(
        'Now slowly to the right. The bass goes and the sound gets thin.',
        (s) => s.A.filter > 0.85,
      ),
      goal('Land in the centre on a "one".', (s) => centred(s.A.filter)),
    ],
  },
  cuts: {
    intro: 'Make a full change without turning any knob past the centre.',
    show: ['high', 'mid', 'low', 'volume', 'meters'],
    goals: [
      goal('Prepare Deck B: turn its LOW all the way down.', (s) => cut(s.B.low)),
      bringInB,
      ...swap,
      takeOutA,
      resetA,
    ],
  },
  transition: {
    intro: 'A whole transition from Deck A to Deck B, one move at a time.',
    show: ['low', 'filter', 'volume', 'crossfader', 'meters'],
    goals: [
      goal('Prepare Deck B: turn its LOW all the way down.', (s) => cut(s.B.low)),
      goal('On a "one", start raising the Deck B channel fader.', (s) => loud(s.B.volume)),
      ...swap,
      goal('Thin Deck A out: turn its filter to the right.', (s) => s.A.filter > 0.8),
      takeOutA,
      resetA,
    ],
  },
  blend: {
    intro: 'A long blend. Take eight beats or more over every move.',
    show: ['high', 'mid', 'low', 'volume', 'meters'],
    start: { B: { low: 0, mid: 0.2 } },
    goals: [
      bringInB,
      goal('Let Deck B open up: bring its MID back to the centre.', (s) => centred(s.B.mid)),
      ...swap,
      goal(
        'Let Deck A step back: turn its MID and HIGH down.',
        (s) => s.A.mid <= 0.3 && s.A.high <= 0.3,
      ),
      takeOutA,
      resetA,
    ],
  },
  cut: {
    intro: 'A short change. Weaken Deck A, then cut across on the "one".',
    show: ['low', 'crossfader'],
    start: { B: { volume: 0.8 }, crossfader: 0 },
    goals: [
      goal('Turn LOW down on Deck A to build tension.', (s) => cut(s.A.low)),
      goal(
        'Count 1, 2, 3, 4. On "one", snap the crossfader fully right.',
        (s) => s.crossfader > 0.95,
      ),
      goal('Reset LOW on Deck A.', (s) => centred(s.A.low)),
    ],
  },
  filterMix: {
    intro: 'Let one track shrink while the other grows, using only filters and faders.',
    show: ['filter', 'volume', 'meters'],
    start: { B: { filter: 1 } },
    goals: [
      bringInB,
      goal('Open Deck B: turn its filter back to the centre.', (s) => centred(s.B.filter)),
      goal('Thin Deck A out: turn its filter to the right.', (s) => s.A.filter > 0.85),
      takeOutA,
      goal('Reset the Deck A filter to the centre.', (s) => centred(s.A.filter)),
    ],
  },
} satisfies Record<string, MixerTask>;

export type MixerTaskName = keyof typeof MIXER_TASKS;

export function mixerStart(task: MixerTask): MixerState {
  return {
    ...MIXER_START,
    A: { ...MIXER_START.A, ...task.start?.A },
    B: { ...MIXER_START.B, ...task.start?.B },
    crossfader: task.start?.crossfader ?? MIXER_START.crossfader,
  };
}
export type { MixerTask };
