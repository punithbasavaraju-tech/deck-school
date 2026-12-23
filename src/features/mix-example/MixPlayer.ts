import { findTrack, type TrackId } from '../../content/tracks';
import { echo, flanger, gate, reverb } from '../exercises/sound/effects';
import { eqDecibels, filterEdges } from '../exercises/sound/Studio';
import { clap, kick, lead, SAMPLE_RATE, scratch } from '../exercises/sound/tracks';
import {
  clockBpm,
  type ControlKey,
  controlAt,
  crossfaderLevel,
  type Hit,
  type MixVersion,
  rampsFor,
  segmentsFor,
  type Side,
  SIDES,
} from './timeline';

const EFFECTS = { echo, reverb, flanger, gate };
const HITS: Record<Hit, () => Float32Array> = { clap, kick, note: () => lead(0), scratch };
/** Decoded tracks are large, so only the two in use are kept. */
const KEEP = 2;
const loaded = new Map<TrackId, Promise<AudioBuffer>>();

/** Encoders add a sliver of silence. Every track starts with a kick, so its first sound is beat 0. */
function trimStart(context: AudioContext, buffer: AudioBuffer): AudioBuffer {
  const samples = buffer.getChannelData(0);
  const first = Math.max(
    0,
    samples.findIndex((value) => Math.abs(value) > 0.05),
  );
  const trimmed = context.createBuffer(1, samples.length - first, buffer.sampleRate);
  trimmed.copyToChannel(samples.subarray(first), 0);
  return trimmed;
}

function load(context: AudioContext, id: TrackId): Promise<AudioBuffer> {
  const known = loaded.get(id);
  loaded.delete(id);
  const track =
    known ??
    fetch(findTrack(id).url)
      .then((response) => {
        if (!response.ok) throw new Error(`Track not found: ${id}`);
        return response.arrayBuffer();
      })
      .then((data) => context.decodeAudioData(data))
      .then((buffer) => trimStart(context, buffer));
  loaded.set(id, track);
  track.catch(() => loaded.delete(id));
  for (const old of [...loaded.keys()].slice(0, -KEEP)) loaded.delete(old);
  return track;
}

/** Plays one version of an example. The whole mix is scheduled at once, so it always keeps time. */
export class MixPlayer {
  readonly #context = new AudioContext();
  readonly #version: MixVersion;
  readonly #meter: AnalyserNode;
  readonly buffers: Partial<Record<Side, AudioBuffer>> = {};
  #startsAt: number | undefined;

  /** Create it from a tap, or phones keep it silent. */
  constructor(version: MixVersion) {
    this.#version = version;
    this.#meter = this.#context.createAnalyser();
    this.#meter.fftSize = 1024;
    void this.#context.resume();
  }

  async start() {
    const { A, B } = this.#version;
    const [bufferA, bufferB] = await Promise.all([
      load(this.#context, A),
      B && load(this.#context, B),
    ]);
    if (this.#context.state === 'closed') return;
    this.buffers.A = bufferA;
    if (bufferB) this.buffers.B = bufferB;
    this.#startsAt = this.#context.currentTime + 0.2;
    this.#schedule();
  }

  /** Beats since the example began, as the learner hears it. */
  get beat(): number {
    if (this.#startsAt === undefined) return 0;
    const { outputLatency = 0 } = this.#context as { outputLatency?: number };
    const seconds = this.#context.currentTime - outputLatency - this.#startsAt;
    return Math.max(0, (seconds * clockBpm(this.#version)) / 60);
  }

  get meter(): AnalyserNode {
    return this.#meter;
  }

  close() {
    if (this.#context.state !== 'closed') void this.#context.close();
  }

  #time(beat: number): number {
    return (this.#startsAt ?? 0) + (beat * 60) / clockBpm(this.#version);
  }

  /** Copies a control's journey onto an audio setting. */
  #follow(key: ControlKey, parameter: AudioParam, convert: (value: number) => number) {
    parameter.value = convert(controlAt(this.#version, key, -1));
    parameter.setValueAtTime(parameter.value, 0);
    for (const { from, to, start, end } of rampsFor(this.#version, key)) {
      // A very short slide instead of a jump, so that nothing clicks.
      const length = Math.max(end - start, 0.03);
      const points = Math.max(1, Math.ceil(length * 4));
      parameter.setValueAtTime(convert(from), this.#time(start));
      for (let point = 1; point <= points; point += 1)
        parameter.linearRampToValueAtTime(
          convert(from + ((to - from) * point) / points),
          this.#time(start + (length * point) / points),
        );
    }
  }

  #schedule() {
    const context = this.#context;
    const bus = context.createGain();
    const clip = context.createWaveShaper();
    clip.curve = new Float32Array([-1, 0, 1]);
    const output = context.createGain();
    output.gain.value = 0.9;
    bus.connect(this.#meter);
    bus.connect(clip).connect(output).connect(context.destination);
    for (const side of SIDES) this.#deck(side, bus);
    for (const { at, hit, pitch = 0 } of this.#version.moves) {
      if (!hit) continue;
      const samples = HITS[hit]();
      const buffer = context.createBuffer(1, samples.length, SAMPLE_RATE);
      buffer.getChannelData(0).set(samples);
      const source = context.createBufferSource();
      source.buffer = buffer;
      source.playbackRate.value = 2 ** (pitch / 12);
      source.connect(bus);
      source.start(this.#time(at));
    }
  }

  #deck(side: Side, bus: AudioNode) {
    const buffer = this.buffers[side];
    if (!buffer) return;
    const context = this.#context;
    const filter = (type: BiquadFilterType, frequency: number) => {
      const node = context.createBiquadFilter();
      node.type = type;
      node.frequency.value = frequency;
      return node;
    };
    const input = context.createGain();
    const low = filter('lowshelf', 220);
    const mid = filter('peaking', 900);
    const high = filter('highshelf', 3500);
    const lowPass = filter('lowpass', 20000);
    const highPass = filter('highpass', 10);
    const fader = context.createGain();
    const crossfader = context.createGain();
    const headphones = context.createGain();
    const tone = input.connect(low).connect(mid).connect(high).connect(lowPass).connect(highPass);
    tone.connect(headphones).connect(bus);
    const channel = tone.connect(fader).connect(crossfader);

    this.#follow(`${side}.gain`, input.gain, (value) => value * 1.4);
    this.#follow(`${side}.low`, low.gain, eqDecibels);
    this.#follow(`${side}.mid`, mid.gain, eqDecibels);
    this.#follow(`${side}.high`, high.gain, eqDecibels);
    this.#follow(`${side}.filter`, lowPass.frequency, (value) => filterEdges(value).lowPass);
    this.#follow(`${side}.filter`, highPass.frequency, (value) => filterEdges(value).highPass);
    this.#follow(`${side}.volume`, fader.gain, (value) => value);
    this.#follow('crossfader', crossfader.gain, (value) => crossfaderLevel(side, value));
    this.#follow(`${side}.phones`, headphones.gain, (value) => value * 0.6);

    const { effect } = this.#version;
    const usesEffect = rampsFor(this.#version, `${side}.fx`).length > 0;
    if (effect && usesEffect) {
      const dry = context.createGain();
      const wet = context.createGain();
      channel.connect(dry).connect(bus);
      EFFECTS[effect](context, channel, wet);
      wet.connect(bus);
      this.#follow(`${side}.fx`, dry.gain, (value) => Math.min(1, 2 * (1 - value)));
      this.#follow(`${side}.fx`, wet.gain, (value) => Math.min(1, 2 * value));
    } else channel.connect(bus);

    this.#play(side, buffer, input);
  }

  #play(side: Side, buffer: AudioBuffer, input: AudioNode) {
    const context = this.#context;
    const track = side === 'A' ? this.#version.A : this.#version.B;
    if (!track) return;
    const { bpm } = findTrack(track);
    const seconds = (beats: number) => (beats * 60) / bpm;
    let current: { source: AudioBufferSourceNode; level: GainNode } | undefined;
    const stop = (at: number) => {
      if (!current) return;
      current.level.gain.setValueAtTime(1, at);
      current.level.gain.linearRampToValueAtTime(0, at + 0.006);
      current.source.stop(at + 0.01);
      current = undefined;
    };
    for (const segment of segmentsFor(this.#version, side)) {
      const at = this.#time(segment.at);
      if (!segment.playing) stop(at);
      else if (segment.jump) {
        stop(at);
        const source = context.createBufferSource();
        const level = context.createGain();
        source.buffer = buffer;
        source.playbackRate.value = segment.bpm / bpm;
        if (segment.loop) {
          source.loop = true;
          source.loopStart = seconds(segment.loop.start);
          source.loopEnd = seconds(segment.loop.start + segment.loop.length);
        }
        level.gain.setValueAtTime(0, 0);
        level.gain.setValueAtTime(0, at);
        level.gain.linearRampToValueAtTime(1, at + 0.002);
        source.connect(level).connect(input);
        source.start(at, seconds(segment.beat));
        current = { source, level };
      } else current?.source.playbackRate.setValueAtTime(segment.bpm / bpm, at);
    }
    stop(this.#time(this.#version.beats));
  }
}
