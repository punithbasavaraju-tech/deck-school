import { renderTrack, SAMPLE_RATE, TRACK_BARS, TRACK_BPM, type TrackName } from './tracks';

const BEATS_PER_SECOND = TRACK_BPM / 60;

export function soundIsAvailable(): boolean {
  return typeof AudioContext !== 'undefined';
}

/** Everything one exercise needs to make sound. Create it from a tap, and close it afterwards. */
export class Studio {
  readonly context = new AudioContext();
  readonly bus: GainNode;
  readonly meter: AnalyserNode;
  readonly #sounds = new Map<string, AudioBuffer>();

  constructor() {
    this.bus = this.context.createGain();
    this.meter = this.context.createAnalyser();
    this.meter.fftSize = 1024;
    const clip = this.context.createWaveShaper();
    clip.curve = new Float32Array([-1, 0, 1]);
    const output = this.context.createGain();
    output.gain.value = 0.5;
    this.bus.connect(this.meter);
    this.bus.connect(clip).connect(output).connect(this.context.destination);
    void this.context.resume();
  }

  buffer(name: string, make: () => Float32Array): AudioBuffer {
    const known = this.#sounds.get(name);
    if (known) return known;
    const samples = make();
    const buffer = this.context.createBuffer(1, samples.length, SAMPLE_RATE);
    buffer.getChannelData(0).set(samples);
    this.#sounds.set(name, buffer);
    return buffer;
  }

  deck(track: TrackName): DeckSound {
    return new DeckSound(
      this,
      this.buffer(track, () => renderTrack(track)),
      TRACK_BARS[track] * 4,
    );
  }

  play(name: string, make: () => Float32Array, { level = 1, rate = 1, backwards = false } = {}) {
    const source = this.context.createBufferSource();
    source.buffer = this.buffer(`${name}${backwards ? ' backwards' : ''}`, () =>
      backwards ? make().reverse() : make(),
    );
    source.playbackRate.value = rate;
    const gain = this.context.createGain();
    gain.gain.value = level;
    source.connect(gain).connect(this.bus);
    source.start();
  }

  /** How long after a sound is due the learner hears it, in seconds. */
  get delay(): number {
    const { outputLatency, baseLatency } = this.context as {
      outputLatency?: number;
      baseLatency?: number;
    };
    return outputLatency ?? baseLatency ?? 0;
  }

  close() {
    void this.context.close();
  }
}

export interface Tone {
  gain: number;
  high: number;
  mid: number;
  low: number;
  filter: number;
  volume: number;
}

/** Knob positions run from 0 to 1, and 0.5 changes nothing. */
export const eqDecibels = (position: number) =>
  position < 0.5 ? -40 * (1 - position * 2) : 12 * (position * 2 - 1);

/** The filter knob: dull to the left, thin to the right, untouched in the centre. */
export const filterEdges = (position: number) => ({
  lowPass: position < 0.48 ? 150 * 73 ** (position * 2) : 20000,
  highPass: position > 0.52 ? 30 * 150 ** (position * 2 - 1) : 10,
});

/** One deck: a looping track with the mixer controls of its channel. */
export class DeckSound {
  readonly meter: AnalyserNode;
  readonly output: GainNode;
  readonly #studio: Studio;
  readonly #buffer: AudioBuffer;
  readonly #beats: number;
  readonly #input: GainNode;
  readonly #high: BiquadFilterNode;
  readonly #mid: BiquadFilterNode;
  readonly #low: BiquadFilterNode;
  readonly #lowPass: BiquadFilterNode;
  readonly #highPass: BiquadFilterNode;
  #source: AudioBufferSourceNode | undefined;
  #loop: { start: number; length: number } | undefined;
  #rate = 1;
  #anchorBeat = 0;
  #anchorTime = 0;

  constructor(studio: Studio, buffer: AudioBuffer, beats: number) {
    const { context } = studio;
    this.#studio = studio;
    this.#buffer = buffer;
    this.#beats = beats;
    const filter = (type: BiquadFilterType, frequency: number) => {
      const node = context.createBiquadFilter();
      node.type = type;
      node.frequency.value = frequency;
      return node;
    };
    this.#input = context.createGain();
    this.#low = filter('lowshelf', 220);
    this.#mid = filter('peaking', 900);
    this.#high = filter('highshelf', 3500);
    this.#lowPass = filter('lowpass', 11000);
    this.#highPass = filter('highpass', 10);
    this.meter = context.createAnalyser();
    this.meter.fftSize = 1024;
    this.output = context.createGain();
    this.#input
      .connect(this.#low)
      .connect(this.#mid)
      .connect(this.#high)
      .connect(this.#lowPass)
      .connect(this.#highPass)
      .connect(this.meter)
      .connect(this.output)
      .connect(studio.bus);
  }

  /** Send the deck through an effect before the mix. */
  insert(effect: AudioNode) {
    this.output.disconnect();
    this.output.connect(effect);
  }

  get playing(): boolean {
    return this.#source !== undefined;
  }

  get beat(): number {
    if (!this.#source) return this.#anchorBeat;
    const passed =
      (this.#studio.context.currentTime - this.#anchorTime) * this.#rate * BEATS_PER_SECOND;
    return this.#wrap(this.#anchorBeat + passed);
  }

  #wrap(beat: number): number {
    const { start, length } = this.#loop ?? { start: 0, length: this.#beats };
    return beat < start + length && beat >= start
      ? beat
      : start + ((((beat - start) % length) + length) % length);
  }

  /** Start or jump. With a loop, only that stretch repeats. */
  play(beat = this.beat, loop?: { start: number; length: number }) {
    this.stop();
    this.#loop = loop;
    const { context } = this.#studio;
    const source = context.createBufferSource();
    source.buffer = this.#buffer;
    source.loop = true;
    source.playbackRate.value = this.#rate;
    if (loop) {
      source.loopStart = loop.start / BEATS_PER_SECOND;
      source.loopEnd = (loop.start + loop.length) / BEATS_PER_SECOND;
    }
    source.connect(this.#input);
    this.#anchorBeat = this.#wrap(beat);
    this.#anchorTime = context.currentTime;
    source.start(0, this.#anchorBeat / BEATS_PER_SECOND);
    this.#source = source;
  }

  stop() {
    this.#anchorBeat = this.beat;
    this.#source?.stop();
    this.#source?.disconnect();
    this.#source = undefined;
  }

  setRate(rate: number) {
    this.#anchorBeat = this.beat;
    this.#anchorTime = this.#studio.context.currentTime;
    this.#rate = rate;
    if (this.#source) this.#source.playbackRate.value = rate;
  }

  setTone(tone: Tone) {
    const now = this.#studio.context.currentTime;
    const set = (parameter: AudioParam, value: number) =>
      parameter.setTargetAtTime(value, now, 0.015);
    set(this.#input.gain, tone.gain * 2);
    set(this.#high.gain, eqDecibels(tone.high));
    set(this.#mid.gain, eqDecibels(tone.mid));
    set(this.#low.gain, eqDecibels(tone.low));
    const { lowPass, highPass } = filterEdges(tone.filter);
    set(this.#lowPass.frequency, lowPass);
    set(this.#highPass.frequency, highPass);
    set(this.output.gain, tone.volume);
  }
}

const readings = new Float32Array(1024);

/** The loudest moment just now, where 1 is the red line. */
export function peakOf(meter: AnalyserNode): number {
  meter.getFloatTimeDomainData(readings);
  let peak = 0;
  for (const value of readings) peak = Math.max(peak, Math.abs(value));
  return peak;
}
