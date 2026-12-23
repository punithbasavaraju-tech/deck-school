import type { GuideEntry } from '../../content/controlGuide';
import type { Deck } from './layout';
import { partsOfControl } from './partsOfControl';

/** The drawn parts that a guide entry is about. */
export function partsOfEntry(entry: GuideEntry, deck: Deck): string[] {
  return entry.parts?.map((name) => `${deck}.${name}`) ?? partsOfControl(entry.controlId, deck);
}
