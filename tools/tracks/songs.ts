import type { BassShape, KickShape } from './synth.ts';

export type Part =
  'kick' | 'hats' | 'clap' | 'perc' | 'bass' | 'chords' | 'lead' | 'pad' | 'roll' | 'riser';

/** What plays in each block of eight bars. All four tracks share this plan, 112 bars in all. */
export const PLAN: readonly (readonly Part[])[] = [
  ['kick', 'hats'],
  ['kick', 'hats', 'clap', 'perc'],
  ['kick', 'hats', 'clap', 'perc', 'bass'],
  ['kick', 'hats', 'clap', 'perc', 'bass', 'chords'],
  ['kick', 'hats', 'clap', 'perc', 'bass', 'chords', 'lead'],
  ['kick', 'hats', 'clap', 'perc', 'bass', 'chords', 'lead'],
  ['pad', 'chords'],
  ['pad', 'lead', 'roll', 'riser'],
  ['kick', 'hats', 'clap', 'perc', 'bass', 'chords', 'lead', 'pad'],
  ['kick', 'hats', 'clap', 'perc', 'bass', 'chords', 'lead', 'pad'],
  ['kick', 'hats', 'clap', 'perc', 'bass', 'chords'],
  ['kick', 'hats', 'clap', 'perc', 'bass', 'chords', 'lead'],
  ['kick', 'hats', 'clap', 'perc', 'bass'],
  ['kick', 'hats', 'perc'],
];

/** [step in sixteenths, semitones from the chord's root, length in sixteenths] */
export type Line = readonly (readonly [step: number, pitch: number, length: number])[];

export interface Song {
  id: string;
  title: string;
  bpm: number;
  /** One chord per entry, as semitones from A. The first number is the root. */
  chords: readonly (readonly number[])[];
  barsPerChord: number;
  kick: KickShape;
  /** Delay on every second sixteenth, as a share of a sixteenth. */
  swing: number;
  closedHats: readonly number[];
  openHats: readonly number[];
  clapTone: number;
  perc: readonly (readonly [step: number, pitch: number])[];
  bass: BassShape;
  bassLine: Line;
  chordSound: 'keys' | 'stab' | 'arp' | 'wide';
  chordSteps: readonly (readonly [step: number, length: number])[];
  leadSound: 'keys' | 'pluck' | 'wide';
  /** Two bars long. Pitches are semitones from A4. */
  lead: Line;
  levels: { hats: number; clap: number; perc: number; bass: number; chords: number; lead: number };
}

const AM9 = [0, 3, 7, 10, 14];
const EM7 = [-5, 2, 5, 10];
const FMAJ7 = [-4, 0, 3, 7];
const CMAJ7 = [3, 7, 10, 14];
const DM7 = [5, 8, 12, 15];
const G = [-2, 2, 5, 10];

export const SONGS: readonly Song[] = [
  {
    id: 'soft-morning',
    title: 'Soft Morning',
    bpm: 120,
    chords: [FMAJ7, EM7, DM7, CMAJ7],
    barsPerChord: 2,
    kick: { pitch: 50, punch: 120, decay: 9, click: 0.05 },
    swing: 0.18,
    closedHats: [2, 6, 10, 14, 15],
    openHats: [],
    clapTone: 1500,
    perc: [
      [3, 900],
      [11, 760],
    ],
    bass: { bite: 0.5, open: 900, close: 300, decay: 9 },
    bassLine: [
      [0, 0, 6],
      [7, 0, 2],
      [10, 7, 4],
    ],
    chordSound: 'keys',
    chordSteps: [
      [0, 10],
      [11, 4],
    ],
    leadSound: 'keys',
    lead: [
      [2, 10, 3],
      [6, 7, 3],
      [10, 3, 5],
      [18, 5, 3],
      [22, 7, 3],
      [26, 2, 6],
    ],
    levels: { hats: 0.48, clap: 0.48, perc: 0.17, bass: 0.61, chords: 0.2, lead: 0.26 },
  },
  {
    id: 'side-street',
    title: 'Side Street',
    bpm: 122,
    chords: [AM9, AM9, DM7, EM7],
    barsPerChord: 1,
    kick: { pitch: 52, punch: 170, decay: 11, click: 0.12 },
    swing: 0.28,
    closedHats: [0, 3, 6, 7, 10, 11, 14],
    openHats: [2, 10],
    clapTone: 1900,
    perc: [
      [3, 330],
      [6, 250],
      [9, 330],
      [14, 420],
    ],
    bass: { bite: 0.55, open: 1500, close: 220, decay: 16 },
    bassLine: [
      [0, 0, 2],
      [3, 0, 1],
      [6, 10, 1],
      [7, 12, 2],
      [10, 0, 2],
      [13, 7, 1],
      [14, 10, 1],
    ],
    chordSound: 'stab',
    chordSteps: [
      [2, 2],
      [5, 1],
      [12, 2],
    ],
    leadSound: 'pluck',
    lead: [
      [0, 12, 2],
      [3, 15, 1],
      [6, 12, 2],
      [11, 10, 2],
      [16, 7, 2],
      [19, 10, 1],
      [22, 12, 3],
      [28, 5, 2],
    ],
    levels: { hats: 0.51, clap: 0.67, perc: 0.27, bass: 0.52, chords: 0.24, lead: 0.3 },
  },
  {
    id: 'night-bus',
    title: 'Night Bus',
    bpm: 124,
    chords: [EM7, EM7, CMAJ7, G],
    barsPerChord: 2,
    kick: { pitch: 47, punch: 200, decay: 10, click: 0.1 },
    swing: 0,
    closedHats: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15],
    openHats: [2, 6, 10, 14],
    clapTone: 1200,
    perc: [
      [5, 1300],
      [13, 1500],
    ],
    bass: { bite: 0.6, open: 900, close: 160, decay: 14 },
    bassLine: [
      [2, 0, 1],
      [3, 0, 1],
      [6, 0, 1],
      [7, 12, 1],
      [10, 0, 1],
      [11, 0, 1],
      [14, 0, 1],
      [15, 7, 1],
    ],
    chordSound: 'arp',
    chordSteps: [],
    leadSound: 'pluck',
    lead: [
      [0, 7, 6],
      [8, 5, 4],
      [14, 2, 6],
      [24, -2, 6],
    ],
    levels: { hats: 0.39, clap: 0.58, perc: 0.14, bass: 0.64, chords: 0.22, lead: 0.36 },
  },
  {
    id: 'main-room',
    title: 'Main Room',
    bpm: 126,
    chords: [AM9.slice(0, 3), FMAJ7.slice(0, 3), CMAJ7.slice(0, 3), G.slice(0, 3)],
    barsPerChord: 1,
    kick: { pitch: 50, punch: 260, decay: 8, click: 0.2 },
    swing: 0,
    closedHats: [0, 4, 8, 12],
    openHats: [2, 6, 10, 14],
    clapTone: 1700,
    perc: [
      [7, 520],
      [15, 640],
    ],
    bass: { bite: 0.85, open: 2200, close: 300, decay: 12 },
    bassLine: [
      [2, 0, 2],
      [6, 0, 2],
      [10, 0, 2],
      [14, 12, 2],
    ],
    chordSound: 'wide',
    chordSteps: [
      [0, 3],
      [3, 3],
      [6, 4],
      [11, 3],
    ],
    leadSound: 'wide',
    lead: [
      [0, 15, 3],
      [3, 12, 3],
      [6, 10, 2],
      [8, 12, 6],
      [16, 7, 3],
      [19, 10, 3],
      [22, 12, 2],
      [24, 10, 7],
    ],
    levels: { hats: 0.6, clap: 0.74, perc: 0.17, bass: 0.52, chords: 0.26, lead: 0.26 },
  },
];
