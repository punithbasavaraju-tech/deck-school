import { type Deck, type Part, PARTS } from './layout';

/** The drawn parts of a control, on one deck when it exists on both. */
export function partsOfControl(controlId: string, deck: Deck): string[] {
  const belongs = (part: Part) =>
    part.controlId === controlId && (part.deck === undefined || part.deck === deck);
  return PARTS.filter(belongs).map((part) => part.id);
}
