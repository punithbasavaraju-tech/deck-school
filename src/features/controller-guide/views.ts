import type { GuideEntry } from '../../content/controlGuide';
import { type Box, findPart, type Part } from './layout';
import { partsOfEntry } from './partsOfEntry';

/** Close-ups that keep every control large enough to tap on a phone. */
export const VIEWS = {
  left: { name: 'Deck A', box: { x: -10, y: -14, w: 400, h: 620 } },
  middle: { name: 'Mixer', box: { x: 370, y: -58, w: 260, h: 716 } },
  right: { name: 'Deck B', box: { x: 602, y: -14, w: 400, h: 620 } },
} satisfies Record<string, { name: string; box: Box }>;

export type View = keyof typeof VIEWS;

export const viewOf = (part: Part): View =>
  part.x < 380 ? 'left' : part.x > 620 ? 'right' : 'middle';

export function viewOfEntry(entry: GuideEntry): View {
  const part = findPart(partsOfEntry(entry, 'A')[0] ?? '');
  return part ? viewOf(part) : 'left';
}
