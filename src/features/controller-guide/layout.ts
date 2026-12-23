/**
 * Where every control sits on the Inpulse 300 MK2, seen from above, in drawing units.
 * Positions follow the layout drawing in the Hercules MK2 manual. The drawing itself is ours.
 */
export type Deck = 'A' | 'B';

type Shape =
  | { kind: 'button' | 'pad' | 'port'; x: number; y: number; w: number; h: number }
  | { kind: 'round' | 'knob' | 'jogTop' | 'jogRing'; x: number; y: number; r: number }
  | { kind: 'fader'; x: number; y: number; w: number; h: number; sideways?: boolean }
  | { kind: 'meter'; x: number; y: number; w: number; h: number }
  | { kind: 'arrow'; x: number; y: number; points: 'up' | 'down' | 'left' | 'right' };

export type Part = Shape & {
  id: string;
  /** Id from content/controls.ts. */
  controlId: string;
  /** What a learner would call it, such as "LOW on Deck B". */
  name: string;
  label?: string;
  deck?: Deck;
};

export interface Box {
  x: number;
  y: number;
  w: number;
  h: number;
}

export const WHOLE: Box = { x: -10, y: -58, w: 1020, h: 716 };

function deckParts(deck: Deck): Part[] {
  const left = deck === 'A' ? 0 : 612;
  const mixerX = deck === 'A' ? 418 : 583;
  const part = (
    id: string,
    controlId: string,
    name: string,
    shape: Shape,
    label?: string,
  ): Part => ({
    ...shape,
    id: `${deck}.${id}`,
    controlId,
    name: `${name} on Deck ${deck}`,
    deck,
    ...(label !== undefined && { label }),
  });
  const button = (x: number, y: number, w: number, h: number): Shape => ({
    kind: 'button',
    x: left + x - w / 2,
    y: y - h / 2,
    w,
    h,
  });
  const round = (x: number, y: number, r = 11): Shape => ({ kind: 'round', x: left + x, y, r });
  const knob = (x: number, y: number): Shape => ({ kind: 'knob', x, y, r: 20 });
  const modes = ['HOT CUE', 'LOOP', 'SLICER', 'SAMPLER'];
  return [
    part('fxOn', 'effects', 'FX ON', button(101, 46, 42, 18), 'FX ON'),
    part('depth', 'effects', 'DEPTH', knob(left + 162, 46), 'DEPTH'),
    part('beat', 'effects', 'BEAT', knob(left + 236, 46), 'BEAT'),
    part('jogRing', 'jog-wheel', 'Outer ring of the jog wheel', {
      kind: 'jogRing',
      x: left + 194,
      y: 233,
      r: 146,
    }),
    part('jogTop', 'jog-wheel', 'Top of the jog wheel', {
      kind: 'jogTop',
      x: left + 194,
      y: 233,
      r: 116,
    }),
    part('loopOn', 'loop', 'Loop ON', round(67, 371), 'ON'),
    part('loopIn', 'loop', 'Loop IN', button(50, 400, 30, 16), 'IN'),
    part('loopOut', 'loop', 'Loop OUT', button(86, 400, 30, 16), 'OUT'),
    part('alignLeft', 'beat-align-arrows', 'Left beat align arrow', {
      kind: 'arrow',
      x: left + 156,
      y: 402,
      points: 'left',
    }),
    part('alignRight', 'beat-align-arrows', 'Right beat align arrow', {
      kind: 'arrow',
      x: left + 232,
      y: 402,
      points: 'right',
    }),
    part('q', 'quantize', 'Q', round(348, 345, 12), 'Q'),
    part('slip', 'slip', 'SLIP', round(325, 374, 12), 'SLIP'),
    part('shift', 'shift', 'SHIFT', button(58, 445, 46, 17), 'SHIFT'),
    part('sync', 'sync', 'SYNC', button(58, 473, 46, 23), 'SYNC'),
    part('cue', 'cue', 'CUE', button(58, 506, 46, 29), 'CUE'),
    part('play', 'play', 'Play/pause', button(58, 541, 46, 29), '▶ ❙❙'),
    ...modes.map((mode, index) =>
      part(`mode${String(index + 1)}`, 'pads', mode, button(114 + 53 * index, 445, 46, 17), mode),
    ),
    ...Array.from({ length: 8 }, (_, index) =>
      part(
        `pad${String(index + 1)}`,
        'pads',
        `Pad ${String(index + 1)}`,
        { ...button(114 + 53 * (index % 4), index < 4 ? 484 : 535, 45, 45), kind: 'pad' } as Shape,
        String(index + 1),
      ),
    ),
    part('tempo', 'tempo-fader', 'Tempo fader', {
      kind: 'fader',
      x: left + 312,
      y: 435,
      w: 40,
      h: 130,
    }),
    part('tempoUp', 'tempo-arrows', 'Top tempo arrow', {
      kind: 'arrow',
      x: left + 363,
      y: 486,
      points: 'up',
    }),
    part('tempoDown', 'tempo-arrows', 'Bottom tempo arrow', {
      kind: 'arrow',
      x: left + 363,
      y: 514,
      points: 'down',
    }),
    part('load', 'load', 'LOAD', { kind: 'button', x: mixerX - 22, y: 24, w: 44, h: 18 }, 'LOAD'),
    part('gain', 'gain', 'GAIN', knob(mixerX, 72), 'GAIN'),
    part('high', 'eq', 'HIGH', knob(mixerX, 132), 'HIGH'),
    part('mid', 'eq', 'MID', knob(mixerX, 191), 'MID'),
    part('low', 'eq', 'LOW', knob(mixerX, 251), 'LOW'),
    part('filter', 'filter', 'FILTER', knob(mixerX, 309), 'FILTER'),
    part(
      'phones',
      'deck-headphone-button',
      'Headphone button',
      { kind: 'button', x: mixerX - 22, y: 347, w: 44, h: 18 },
      '🎧 ' + deck,
    ),
    part('volume', 'channel-fader', 'Channel fader', {
      kind: 'fader',
      x: mixerX - 22,
      y: 396,
      w: 44,
      h: 98,
    }),
  ];
}

const centreParts: Part[] = [
  {
    id: 'usb',
    controlId: 'usb',
    name: 'USB port',
    label: 'USB',
    kind: 'port',
    x: 446,
    y: -42,
    w: 40,
    h: 28,
  },
  {
    id: 'speakers',
    controlId: 'speaker-output',
    name: 'Speaker output (RCA)',
    label: 'SPEAKERS',
    kind: 'port',
    x: 496,
    y: -42,
    w: 74,
    h: 28,
  },
  {
    id: 'browser',
    controlId: 'browser-knob',
    name: 'Browser knob',
    label: 'BROWSER',
    kind: 'knob',
    x: 500,
    y: 66,
    r: 28,
  },
  {
    id: 'assistant',
    controlId: 'assistant',
    name: 'ASSISTANT',
    label: 'ASSISTANT',
    kind: 'round',
    x: 500,
    y: 126,
    r: 11,
  },
  {
    id: 'master',
    controlId: 'master-volume',
    name: 'MASTER volume',
    label: 'MASTER',
    kind: 'knob',
    x: 500,
    y: 235,
    r: 20,
  },
  {
    id: 'phonesVolume',
    controlId: 'headphone-volume',
    name: 'HEADPHONES volume',
    label: 'HEADPHONES',
    kind: 'knob',
    x: 500,
    y: 300,
    r: 20,
  },
  {
    id: 'masterPhones',
    controlId: 'master-headphone-button',
    name: 'MASTER headphone button',
    label: 'MASTER',
    kind: 'button',
    x: 475,
    y: 347,
    w: 50,
    h: 18,
  },
  {
    id: 'guide',
    controlId: 'beatmatch-guide',
    name: 'BEATMATCH GUIDE',
    label: 'GUIDE',
    kind: 'button',
    x: 475,
    y: 375,
    w: 50,
    h: 18,
  },
  {
    id: 'meters',
    controlId: 'level-meters',
    name: 'Level meters',
    kind: 'meter',
    x: 471,
    y: 402,
    w: 58,
    h: 94,
  },
  {
    id: 'crossfader',
    controlId: 'crossfader',
    name: 'Crossfader',
    kind: 'fader',
    sideways: true,
    x: 432,
    y: 515,
    w: 136,
    h: 40,
  },
  {
    id: 'headphoneJack',
    controlId: 'headphone-output',
    name: 'Headphone jack',
    label: 'HEADPHONES',
    kind: 'port',
    x: 518,
    y: 610,
    w: 88,
    h: 30,
  },
];

export const PARTS: readonly Part[] = [...deckParts('A'), ...centreParts, ...deckParts('B')];

export function findPart(id: string): Part | undefined {
  return PARTS.find((part) => part.id === id);
}

export function boxOf(part: Part): Box {
  if ('w' in part) return { x: part.x, y: part.y, w: part.w, h: part.h };
  const r = 'r' in part ? part.r : 12;
  return { x: part.x - r, y: part.y - r, w: r * 2, h: r * 2 };
}

/** The part of the drawing to show, so that these parts are large enough to read. */
export function frameFor(partIds: readonly string[]): Box {
  const boxes = partIds.flatMap((id) => {
    const part = findPart(id);
    return part ? [boxOf(part)] : [];
  });
  if (boxes.length === 0) return WHOLE;
  const left = Math.min(...boxes.map((box) => box.x)) - 36;
  const right = Math.max(...boxes.map((box) => box.x + box.w)) + 36;
  const top = Math.min(...boxes.map((box) => box.y)) - 36;
  const bottom = Math.max(...boxes.map((box) => box.y + box.h)) + 36;
  const w = Math.max(right - left, (bottom - top) * 1.4, 390);
  if (w > 760) return WHOLE;
  const h = w / 1.4;
  const clamp = (value: number, low: number, high: number) => Math.min(Math.max(value, low), high);
  return {
    x: clamp((left + right - w) / 2, WHOLE.x, WHOLE.x + WHOLE.w - w),
    y: clamp((top + bottom - h) / 2, WHOLE.y, WHOLE.y + WHOLE.h - h),
    w,
    h,
  };
}

/** The part nearest to a point, so that a fingertip does not have to be exact. */
export function nearestPart(x: number, y: number, reach = 30): Part | undefined {
  let best: Part | undefined;
  let bestDistance = reach;
  for (const part of PARTS) {
    const box = boxOf(part);
    const distance = part.kind.startsWith('jog')
      ? Math.hypot(x - part.x, y - part.y) - ('r' in part ? part.r : 0)
      : Math.hypot(
          Math.max(box.x - x, 0, x - box.x - box.w),
          Math.max(box.y - y, 0, y - box.y - box.h),
        );
    if (Math.max(distance, 0) < bestDistance || (part.kind === 'jogTop' && distance <= 0)) {
      best = part;
      bestDistance = Math.max(distance, 0);
    }
  }
  return best;
}
