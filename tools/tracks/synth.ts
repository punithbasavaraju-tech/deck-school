/** Small instruments for the four course tracks. Everything here is original and made from maths. */
export const RATE = 44100;
const TAU = Math.PI * 2;

export class Stereo {
  readonly left: Float32Array;
  readonly right: Float32Array;

  readonly length: number;

  constructor(length: number) {
    this.length = length;
    this.left = new Float32Array(length);
    this.right = new Float32Array(length);
  }

  /** Mixes a mono sound in. Pan runs from -1 to 1. */
  add(sound: Float32Array, at: number, level: number, pan = 0) {
    const start = Math.round(at);
    const left = level * Math.cos(((pan + 1) * Math.PI) / 4) * Math.SQRT2;
    const right = level * Math.sin(((pan + 1) * Math.PI) / 4) * Math.SQRT2;
    const end = Math.min(sound.length, this.length - start);
    for (let i = 0; i < end; i += 1) {
      const value = sound[i] ?? 0;
      this.left[start + i]! += value * left;
      this.right[start + i]! += value * right;
    }
  }
}

let seed = 1;
const random = () => {
  seed = (seed * 48271) % 2147483647;
  return (seed / 2147483647) * 2 - 1;
};

const make = (seconds: number, shape: (time: number, index: number) => number) =>
  Float32Array.from({ length: Math.round(seconds * RATE) }, (_, i) => shape(i / RATE, i));

/** A resonant filter that can move while it runs. */
function filter(resonance: number) {
  let low = 0;
  let band = 0;
  return (input: number, cutoff: number) => {
    const g = Math.tan((Math.PI * Math.min(cutoff, RATE * 0.45)) / RATE);
    const k = 1 / resonance;
    const v3 = input - low;
    const a1 = 1 / (1 + g * (g + k));
    const v1 = a1 * band + g * a1 * v3;
    const v2 = low + g * v1;
    band = 2 * v1 - band;
    low = 2 * v2 - low;
    return { low: v2, band: v1, high: input - k * v1 - v2 };
  };
}

/** A sawtooth with its edge rounded, so that high notes do not whistle. */
function saw(frequency: number, phase = 0) {
  const step = frequency / RATE;
  let position = phase;
  return () => {
    position += step;
    if (position >= 1) position -= 1;
    let value = 2 * position - 1;
    if (position < step) {
      const t = position / step;
      value -= t + t - t * t - 1;
    } else if (position > 1 - step) {
      const t = (position - 1) / step;
      value -= t * t + t + t + 1;
    }
    return value;
  };
}

const edge = (time: number, seconds: number, attack: number, release: number) =>
  Math.min(1, time / attack) * Math.min(1, Math.max(0, seconds - time) / release);

export interface KickShape {
  pitch: number;
  punch: number;
  decay: number;
  click: number;
}

export const kick = ({ pitch, punch, decay, click }: KickShape) =>
  make(0.42, (t) => {
    const phase = pitch * t + (punch / 38) * (1 - Math.exp(-t * 38));
    const body = Math.sin(TAU * phase + 0.4) * Math.exp(-t * decay);
    return (
      (Math.tanh(body * 1.6) + random() * click * Math.exp(-t * 350)) * edge(t, 0.42, 0.0004, 0.05)
    );
  });

export function hat(seconds: number, tone: number) {
  const shape = filter(0.8);
  return make(
    seconds,
    (t) =>
      shape(random(), tone).high * Math.exp((-t * 5) / seconds) * edge(t, seconds, 0.001, 0.01),
  );
}

export function clap(tone: number, seconds = 0.28) {
  const shape = filter(1.4);
  return make(seconds, (t) => {
    const bursts = [0, 0.011, 0.023].reduce(
      (sum, at) => sum + (t >= at ? Math.exp(-(t - at) * 190) : 0),
      0,
    );
    const tail = t > 0.023 ? Math.exp(-(t - 0.023) * 17) * 0.55 : 0;
    return shape(random(), tone).band * (bursts + tail) * edge(t, seconds, 0.0005, 0.02);
  });
}

export const drum = (frequency: number, seconds: number) =>
  make(
    seconds,
    (t) =>
      Math.sin(TAU * (frequency * t + 1.2 * (1 - Math.exp(-t * 60)))) *
      Math.exp((-t * 5) / seconds) *
      edge(t, seconds, 0.001, 0.01),
  );

/** Rising noise that leads into a new section. */
export function riser(seconds: number) {
  const shape = filter(2.5);
  return make(seconds, (t) => {
    const progress = t / seconds;
    return shape(random(), 400 * 22 ** progress).band * progress ** 2 * edge(t, seconds, 0.1, 0.02);
  });
}

export function crash() {
  const shape = filter(0.7);
  return make(2.6, (t) => shape(random(), 4200).high * Math.exp(-t * 2) * edge(t, 2.6, 0.001, 0.2));
}

export interface BassShape {
  /** 0 is a round sine, 1 is a full sawtooth. */
  bite: number;
  open: number;
  close: number;
  decay: number;
}

export function bass(frequency: number, seconds: number, { bite, open, close, decay }: BassShape) {
  const wave = saw(frequency);
  const shape = filter(1.5);
  return make(seconds, (t) => {
    const bright = shape(wave(), close + (open - close) * Math.exp(-t * decay)).low * bite;
    const round = Math.sin(TAU * frequency * t) * (1 - bite * 0.35);
    return Math.tanh((bright + round) * 1.1) * edge(t, seconds, 0.004, 0.025);
  });
}

/** An electric piano: one wave bends another. */
export const keys = (frequency: number, seconds: number) =>
  make(seconds, (t) => {
    const bell = Math.sin(TAU * frequency * 14 * t) * 0.25 * Math.exp(-t * 16);
    const body = Math.sin(TAU * frequency * t) * 1.5 * Math.exp(-t * 3.2);
    return (
      Math.sin(TAU * frequency * t + body + bell) *
      Math.exp(-t * 1.3) *
      edge(t, seconds, 0.003, 0.08)
    );
  });

export function pluck(frequency: number, seconds: number, open: number, decay = 13) {
  const waves = [saw(frequency), saw(frequency * 1.004, 0.4)];
  const shape = filter(1.8);
  return make(
    seconds,
    (t) =>
      shape(waves.reduce((sum, wave) => sum + wave(), 0) * 0.5, 250 + open * Math.exp(-t * decay))
        .low *
      Math.exp(-t * decay * 0.4) *
      edge(t, seconds, 0.002, 0.03),
  );
}

/** Several sawtooths slightly out of tune with each other. */
export function wide(
  frequency: number,
  seconds: number,
  cutoff: number,
  attack: number,
  seat: number,
) {
  const waves = [-0.0042, -0.0017, 0.0011, 0.0039].map((off, index) =>
    saw(frequency * (1 + off * (seat % 2 ? 1 : -1)), (index * 0.37 + seat * 0.19) % 1),
  );
  const shape = filter(0.8);
  return make(
    seconds,
    (t) =>
      shape(waves.reduce((sum, wave) => sum + wave(), 0) * 0.28, cutoff).low *
      edge(t, seconds, attack, Math.min(0.35, seconds / 3)),
  );
}

/** Echoes that swap sides. */
export function pingPong(input: Stereo, seconds: number, feedback: number, wet: number) {
  const gap = Math.round(seconds * RATE);
  const left = new Float32Array(input.length);
  const right = new Float32Array(input.length);
  for (let i = gap; i < input.length; i += 1) {
    left[i] = ((input.left[i - gap]! + input.right[i - gap]!) / 2 + right[i - gap]!) * feedback;
    right[i] = left[i - gap]! * feedback;
  }
  for (let i = 0; i < input.length; i += 1) {
    input.left[i]! += left[i]! * wet;
    input.right[i]! += right[i]! * wet;
  }
}

/** A room, built from delays that feed back into each other. */
export function room(input: Stereo, size: number, wet: number) {
  const run = (samples: Float32Array, spread: number) => {
    const out = new Float32Array(samples.length);
    for (const length of [1557, 1617, 1491, 1422, 1277, 1356]) {
      const line = new Float32Array(length + spread);
      let index = 0;
      let soft = 0;
      for (let i = 0; i < samples.length; i += 1) {
        const value = line[index]!;
        soft = value * 0.7 + soft * 0.3;
        line[index] = samples[i]! + soft * size;
        out[i]! += value / 6;
        index = (index + 1) % line.length;
      }
    }
    for (const length of [225, 556, 441]) {
      const line = new Float32Array(length + spread);
      let index = 0;
      for (let i = 0; i < out.length; i += 1) {
        const held = line[index]!;
        const value = out[i]!;
        line[index] = value + held * 0.5;
        out[i] = held - value * 0.5;
        index = (index + 1) % line.length;
      }
    }
    return out;
  };
  const left = run(input.left, 0);
  const right = run(input.right, 23);
  for (let i = 0; i < input.length; i += 1) {
    input.left[i]! += left[i]! * wet;
    input.right[i]! += right[i]! * wet;
  }
}
