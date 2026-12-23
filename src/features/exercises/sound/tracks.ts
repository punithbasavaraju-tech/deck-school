/** Practice music made in code, so the app never ships or needs anyone's recordings. */
export const SAMPLE_RATE = 22050;
export const TRACK_BPM = 120;
export const BEAT_SAMPLES = (SAMPLE_RATE * 60) / TRACK_BPM;

type Part = 'kick' | 'hat' | 'clap' | 'bass' | 'lead';
export type TrackName = 'warm' | 'bright' | 'phrases' | 'drums';

const note = (semitonesFromA4: number) => 440 * 2 ** (semitonesFromA4 / 12);

/** The same hiss every time, so that a track always sounds and tests the same. */
function noise(length: number): Float32Array {
  const samples = new Float32Array(length);
  let seed = 7;
  for (let i = 0; i < length; i += 1) {
    seed = (seed * 16807) % 2147483647;
    samples[i] = (seed / 2147483647) * 2 - 1;
  }
  return samples;
}

function sound(seconds: number, shape: (time: number, index: number) => number): Float32Array {
  return Float32Array.from({ length: Math.round(seconds * SAMPLE_RATE) }, (_, i) =>
    shape(i / SAMPLE_RATE, i),
  );
}

const HISS = noise(SAMPLE_RATE);
const hiss = (index: number) => HISS[index % HISS.length] ?? 0;

export const kick = () =>
  sound(
    0.24,
    (t) => Math.sin(2 * Math.PI * (48 * t + 9 * (1 - Math.exp(-t * 32)))) * Math.exp(-t * 13),
  );
export const hat = () => sound(0.06, (t, i) => (hiss(i) - hiss(i + 1)) * 0.4 * Math.exp(-t * 70));
export const clap = () =>
  sound(0.16, (t, i) => (hiss(i) - 0.6 * hiss(i + 2)) * 0.5 * Math.exp(-t * 26));
const tone = (frequency: number, seconds: number, fade: number, overtones: number) =>
  sound(seconds, (t) => {
    let value = 0;
    for (let k = 1; k <= overtones; k += 1) value += Math.sin(2 * Math.PI * frequency * k * t) / k;
    return (
      value * 0.5 * Math.min(1, t * 200) * Math.exp(-t * fade) * Math.min(1, (seconds - t) * 100)
    );
  });
export const lead = (semitones: number) => tone(note(semitones), 0.32, 7, 5);

/** A record pushed forward under the needle. */
export const scratch = () => {
  const samples = new Float32Array(3300);
  clap().forEach((value, index) => {
    if (index < samples.length) samples[index] = value * 0.3;
  });
  let phase = 0;
  return samples.map((value, index) => {
    phase += (200 + 1500 * (index / 3300) ** 2) / 22050;
    return (value + ((phase % 1) - 0.5) * 0.9) * Math.sin((Math.PI * index) / 3300);
  });
};

const TUNES = {
  warm: { bass: [-33, -33, -30, -28], lead: [-9, -6, -2, 3], bassBeats: [0.5, 1.5, 2.5, 3.5] },
  bright: { bass: [-36, -31, -36, -34], lead: [3, 7, 0, 10], bassBeats: [0, 0.75, 1.5, 2.75] },
};

const PHRASES: readonly (readonly Part[])[] = [
  ['kick'],
  ['kick', 'hat'],
  ['kick', 'hat', 'bass'],
  ['kick', 'hat', 'clap', 'bass', 'lead'],
  ['lead'],
  ['kick', 'hat', 'clap', 'bass', 'lead'],
  ['kick', 'clap', 'bass'],
  ['kick', 'hat'],
];

export const TRACK_BARS: Record<TrackName, number> = { warm: 8, bright: 8, phrases: 32, drums: 4 };

function partsFor(track: TrackName, bar: number): readonly Part[] {
  if (track === 'phrases') return PHRASES[Math.floor(bar / 4) % PHRASES.length] ?? [];
  return track === 'drums' ? ['kick', 'hat', 'clap'] : ['kick', 'hat', 'clap', 'bass', 'lead'];
}

export function renderTrack(track: TrackName): Float32Array {
  const bars = TRACK_BARS[track];
  const mix = new Float32Array(bars * 4 * BEAT_SAMPLES);
  const add = (samples: Float32Array, beat: number, level: number) => {
    const start = Math.round(beat * BEAT_SAMPLES);
    for (let i = 0; i < samples.length && start + i < mix.length; i += 1) {
      mix[start + i] = (mix[start + i] ?? 0) + (samples[i] ?? 0) * level;
    }
  };
  const tune = track === 'bright' ? TUNES.bright : TUNES.warm;
  const drums = { kick: kick(), hat: hat(), clap: clap() };
  const bass = tune.bass.map((pitch) => tone(note(pitch), 0.24, 5, 3));
  const leads = tune.lead.map(lead);
  for (let bar = 0; bar < bars; bar += 1) {
    const parts = partsFor(track, bar);
    const at = bar * 4;
    if (parts.includes('kick'))
      [0, 1, 2, 3].forEach((beat) => {
        add(drums.kick, at + beat, 0.55);
      });
    if (parts.includes('hat'))
      [0.5, 1.5, 2.5, 3.5].forEach((beat) => {
        add(drums.hat, at + beat, 0.4);
      });
    if (parts.includes('clap'))
      [1, 3].forEach((beat) => {
        add(drums.clap, at + beat, 0.35);
      });
    const bassNote = bass[bar % 4];
    if (parts.includes('bass') && bassNote) {
      tune.bassBeats.forEach((beat) => {
        add(bassNote, at + beat, 0.42);
      });
    }
    if (parts.includes('lead')) {
      [0, 0.75, 1.5, 2.5].forEach((beat, index) => {
        const melody = leads[(index + bar) % 4];
        if (melody) add(melody, at + beat, 0.22);
      });
    }
  }
  return mix;
}
