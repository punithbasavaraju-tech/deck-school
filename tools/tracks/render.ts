import { PLAN, type Song } from './songs.ts';
import * as synth from './synth.ts';

const BARS_PER_BLOCK = 8;
/** At this speed all four tracks are exactly in tune with each other. */
const SHARED_BPM = 124;

export function render(song: Song): synth.Stereo {
  const step = (synth.RATE * 60) / song.bpm / 4;
  const bars = PLAN.length * BARS_PER_BLOCK;
  const length = Math.round(bars * 16 * step);
  const drums = new synth.Stereo(length);
  const bass = new synth.Stereo(length);
  const music = new synth.Stereo(length);
  const tune = (440 * song.bpm) / SHARED_BPM;
  const pitch = (semitones: number) => tune * 2 ** (semitones / 12);
  const seconds = (steps: number) => (steps * step) / synth.RATE;
  const cache = new Map<string, Float32Array>();
  const once = (name: string, make: () => Float32Array) => {
    const sound = cache.get(name) ?? make();
    cache.set(name, sound);
    return sound;
  };

  const kick = synth.kick(song.kick);
  const clap = synth.clap(song.clapTone);
  const openHat = synth.hat(0.2, 7000);
  const closedHat = synth.hat(0.055, 8200);
  const { levels } = song;

  const leadNote = (semitones: number, steps: number) =>
    once(`lead ${String(semitones)} ${String(steps)}`, () => {
      const frequency = pitch(semitones);
      if (song.leadSound === 'keys') return synth.keys(frequency, seconds(steps + 3));
      if (song.leadSound === 'pluck') return synth.pluck(frequency, seconds(steps + 1), 3600, 8);
      return synth.wide(frequency, seconds(steps), 5200, 0.006, 1);
    });

  for (let bar = 0; bar < bars; bar += 1) {
    const block = Math.floor(bar / BARS_PER_BLOCK);
    const inBlock = bar % BARS_PER_BLOCK;
    const parts = new Set(PLAN[block]);
    const has = (part: (typeof PLAN)[number][number]) => parts.has(part);
    const at = (s: number) => (bar * 16 + s + (s % 2 === 1 ? song.swing : 0)) * step;
    const lastBar = inBlock === BARS_PER_BLOCK - 1;
    const chord = song.chords[Math.floor(bar / song.barsPerChord) % song.chords.length] ?? [0];
    const root = chord[0] ?? 0;

    if (has('kick')) {
      // The last beat before a new block is left open, so that phrases can be heard coming.
      const beats = lastBar && block !== 13 ? [0, 4, 8] : [0, 4, 8, 12];
      for (const s of beats) drums.add(kick, at(s), 0.46);
    }
    if (has('hats')) {
      for (const s of song.closedHats)
        drums.add(closedHat, at(s), levels.hats * (s % 4 === 2 ? 1 : 0.6), 0.25);
      if (block > 0) for (const s of song.openHats) drums.add(openHat, at(s), levels.hats, -0.2);
    }
    if (has('clap')) for (const s of [4, 12]) drums.add(clap, at(s), levels.clap);
    if (has('perc'))
      for (const [s, tone] of song.perc)
        drums.add(
          once(`perc ${String(tone)}`, () => synth.drum(tone, 0.13)),
          at(s),
          levels.perc,
          s % 2 ? 0.45 : -0.45,
        );
    if (has('roll')) {
      const every = inBlock < 4 ? 4 : inBlock < 6 ? 2 : 1;
      for (let s = 0; s < 16; s += every)
        drums.add(clap, at(s), levels.clap * (0.25 + (0.6 * (inBlock * 16 + s)) / 128));
    }
    if (has('riser') && inBlock === 0) music.add(synth.riser(seconds(128)), at(0), 0.3);
    if (inBlock === 0 && [2, 4, 8, 10, 12].includes(block))
      drums.add(once('crash', synth.crash), at(0), 0.13);

    if (has('bass'))
      for (const [s, up, steps] of song.bassLine) {
        const deep = root > 2 ? root - 12 : root;
        bass.add(
          once(`bass ${String(deep + up)} ${String(steps)}`, () =>
            synth.bass(pitch(deep + up - 36), seconds(steps) * 0.95, song.bass),
          ),
          at(s),
          levels.bass,
        );
      }

    if (has('chords')) {
      if (song.chordSound === 'arp') {
        for (let s = 0; s < 16; s += 1) {
          const tone = chord[(s * 3 + Math.floor(s / 5)) % chord.length] ?? 0;
          const note = tone + (s % 8 > 5 ? 12 : 0);
          // The filter opens over sixteen bars.
          const open = 700 + 260 * (bar % 16);
          music.add(
            once(`arp ${String(note)} ${String(open)}`, () =>
              synth.pluck(pitch(note), 0.2, open, 18),
            ),
            at(s),
            levels.chords,
            s % 2 ? 0.5 : -0.5,
          );
        }
      } else {
        for (const [s, steps] of song.chordSteps)
          chord.forEach((tone, seat) => {
            const note = song.chordSound === 'wide' ? tone : tone - (seat === 0 ? 12 : 0);
            const sound = once(`chord ${String(note)} ${String(steps)} ${String(seat)}`, () => {
              if (song.chordSound === 'keys') return synth.keys(pitch(note), seconds(steps + 1));
              if (song.chordSound === 'stab') return synth.pluck(pitch(note), 0.26, 3000, 12);
              return synth.wide(pitch(note), seconds(steps) * 0.85, 4200, 0.005, seat);
            });
            music.add(
              sound,
              at(s),
              levels.chords,
              (seat / Math.max(1, chord.length - 1) - 0.5) * 1.2,
            );
          });
      }
    }
    if (has('pad') && bar % song.barsPerChord === 0)
      chord.forEach((tone, seat) => {
        music.add(
          once(`pad ${String(tone)}`, () =>
            synth.wide(pitch(tone), seconds(song.barsPerChord * 16), 1300, 0.35, seat),
          ),
          at(0),
          has('kick') ? 0.045 : 0.085,
          seat % 2 ? 0.7 : -0.7,
        );
      });
    if (has('lead'))
      for (const [s, note, steps] of song.lead)
        if (Math.floor(s / 16) === bar % 2)
          music.add(leadNote(note, steps), at(s % 16), levels.lead * (has('roll') ? 0.75 : 1), 0.1);
  }

  synth.pingPong(music, seconds(3), 0.42, 0.5);
  synth.room(music, 0.82, 0.32);
  duck(song, [music, 0.65], [bass, 0.8]);
  return finish([drums, bass, music]);
}

/** Makes room for each kick drum by dipping everything else for a moment. */
function duck(song: Song, ...targets: (readonly [synth.Stereo, number])[]) {
  const beat = (synth.RATE * 60) / song.bpm;
  for (const [track, depth] of targets)
    for (let i = 0; i < track.length; i += 1) {
      const bar = Math.floor(i / beat / 4);
      if (!PLAN[Math.floor(bar / BARS_PER_BLOCK)]?.includes('kick')) continue;
      const gain = 1 - depth * Math.exp(-(((i % beat) / synth.RATE) * 11));
      track.left[i]! *= gain;
      track.right[i]! *= gain;
    }
}

/** Mixes the parts, sets a common loudness and rounds off the peaks. */
function finish(parts: readonly synth.Stereo[]): synth.Stereo {
  const length = parts[0]?.length ?? 0;
  const out = new synth.Stereo(length);
  let energy = 0;
  let counted = 0;
  for (const part of parts)
    for (let i = 0; i < length; i += 1) {
      out.left[i]! += part.left[i]!;
      out.right[i]! += part.right[i]!;
    }
  for (let i = Math.round(length * 0.58); i < length * 0.7; i += 1) {
    energy += out.left[i]! ** 2 + out.right[i]! ** 2;
    counted += 2;
  }
  const gain = 0.2 / Math.sqrt(energy / counted);
  for (const side of [out.left, out.right])
    for (let i = 0; i < length; i += 1) {
      const fade = Math.min(1, (length - i) / 400);
      side[i] = Math.tanh(side[i]! * gain * 1.15) * 0.86 * fade;
    }
  return out;
}
