import { findTrack, type TrackId } from '../../content/tracks';

export type Side = 'A' | 'B';
export const SIDES: readonly Side[] = ['A', 'B'];

export type EffectName = 'echo' | 'reverb' | 'flanger' | 'gate';
export type DeckControl = 'gain' | 'high' | 'mid' | 'low' | 'filter' | 'volume' | 'phones' | 'fx';
export type ControlKey = `${Side}.${DeckControl}` | 'crossfader';
export type Hit = 'clap' | 'kick' | 'note' | 'scratch';

/** What happens to a deck at one moment. Beats are counted from the start of its track. */
export interface DeckAction {
  play?: number;
  /** Repeat this many beats from where `play` begins. */
  loop?: number;
  stop?: true;
  bpm?: number;
  /** Push the track this many beats ahead, or back if below zero, during one beat. */
  nudge?: number;
}

export interface Move extends Partial<Record<Side, DeckAction>> {
  /** Beats since the example began. */
  at: number;
  /** How many beats the controls take to get there. */
  over?: number;
  set?: Partial<Record<ControlKey, number>>;
  /** Shown while it happens. */
  say?: string;
  /** Buttons without a picture of their own, such as "Pad 1 on Deck A". */
  press?: string;
  hit?: Hit;
  /** Semitones, for a hit. */
  pitch?: number;
}

export interface MixVersion {
  /** Names the version when an example has more than one. */
  label: string;
  A: TrackId;
  B?: TrackId;
  /** Speed of the clock, and of both decks unless a move says otherwise. */
  bpm?: number;
  /** Deck B's speed at the start. */
  bpmB?: number;
  effect?: EffectName;
  beats: number;
  start?: Partial<Record<ControlKey, number>>;
  moves: readonly Move[];
}

export type MixExampleSpec = readonly [MixVersion, ...MixVersion[]];

export const clockBpm = (version: MixVersion) => version.bpm ?? findTrack(version.A).bpm;

/** Where every control rests before an example changes it. 0.5 is the centre of a knob. */
const REST: Record<ControlKey, number> = {
  'A.gain': 0.5,
  'A.high': 0.5,
  'A.mid': 0.5,
  'A.low': 0.5,
  'A.filter': 0.5,
  'A.volume': 0.8,
  'A.phones': 0,
  'A.fx': 0,
  'B.gain': 0.5,
  'B.high': 0.5,
  'B.mid': 0.5,
  'B.low': 0.5,
  'B.filter': 0.5,
  'B.volume': 0,
  'B.phones': 0,
  'B.fx': 0,
  crossfader: 0.5,
};
export const CONTROL_KEYS = Object.keys(REST) as ControlKey[];

export interface Ramp {
  from: number;
  to: number;
  start: number;
  end: number;
}

/** Every change of one control, in beats, in order. */
export function rampsFor(version: MixVersion, key: ControlKey): Ramp[] {
  const ramps: Ramp[] = [];
  let value = version.start?.[key] ?? REST[key];
  for (const move of version.moves) {
    const to = move.set?.[key];
    if (to === undefined) continue;
    const over = key.endsWith('.phones') ? 0 : (move.over ?? 1);
    ramps.push({ from: value, to, start: move.at, end: move.at + over });
    value = to;
  }
  return ramps;
}

export function controlAt(version: MixVersion, key: ControlKey, beat: number): number {
  const ramp = rampsFor(version, key).findLast(({ start }) => beat >= start);
  if (!ramp) return version.start?.[key] ?? REST[key];
  if (beat >= ramp.end) return ramp.to;
  return ramp.from + ((ramp.to - ramp.from) * (beat - ramp.start)) / (ramp.end - ramp.start);
}

/** The controls worth drawing: the ones that this version changes or starts somewhere unusual. */
export function controlsUsed(version: MixVersion): ControlKey[] {
  const changed = new Set(version.moves.flatMap(({ set }) => Object.keys(set ?? {})));
  return CONTROL_KEYS.filter(
    (key) => changed.has(key) || (version.start?.[key] ?? REST[key]) !== REST[key],
  );
}

/** A stretch of time in which a deck moves at one speed. */
export interface Segment {
  /** Beats on the example's clock. */
  at: number;
  /** Beats into the track. */
  beat: number;
  bpm: number;
  playing: boolean;
  /** Set when this segment starts a new piece of audio. */
  jump: boolean;
  loop?: { start: number; length: number };
}

const fold = (beat: number, loop: Segment['loop']) =>
  loop && beat >= loop.start + loop.length
    ? loop.start + ((beat - loop.start) % loop.length)
    : beat;

function positionIn(segment: Segment, at: number, clock: number): number {
  if (!segment.playing) return segment.beat;
  return fold(segment.beat + ((at - segment.at) * segment.bpm) / clock, segment.loop);
}

export function segmentsFor(version: MixVersion, side: Side): Segment[] {
  const clock = clockBpm(version);
  let bpm = side === 'B' ? (version.bpmB ?? clock) : clock;
  const segments: Segment[] = [{ at: 0, beat: 0, bpm, playing: false, jump: false }];
  const last = () => segments[segments.length - 1] as Segment;
  const change = (at: number, change: Partial<Segment>) => {
    segments.push({ ...last(), beat: positionIn(last(), at, clock), jump: false, ...change, at });
  };
  for (const move of version.moves) {
    const action = move[side];
    if (!action) continue;
    if (action.bpm !== undefined) bpm = action.bpm;
    if (action.play !== undefined) {
      segments.push({
        at: move.at,
        beat: action.play,
        bpm,
        playing: true,
        jump: true,
        ...(action.loop !== undefined && { loop: { start: action.play, length: action.loop } }),
      });
    } else if (action.stop) {
      change(move.at, { playing: false });
    } else if (action.nudge !== undefined) {
      change(move.at, { bpm: bpm + action.nudge * clock });
      change(move.at + 1, { bpm });
    } else {
      change(move.at, { bpm });
    }
  }
  return segments;
}

export interface DeckNow {
  beat: number;
  bpm: number;
  playing: boolean;
}

export function deckAt(version: MixVersion, segments: readonly Segment[], at: number): DeckNow {
  const segment = segments.findLast((item) => at >= item.at) ?? segments[0];
  if (!segment) return { beat: 0, bpm: 0, playing: false };
  return {
    beat: positionIn(segment, at, clockBpm(version)),
    bpm: segment.bpm,
    playing: segment.playing,
  };
}

/** Both decks are heard in the middle, and only one at each end. */
export const crossfaderLevel = (side: Side, crossfader: number) =>
  Math.min(1, 2 * (side === 'A' ? 1 - crossfader : crossfader));
