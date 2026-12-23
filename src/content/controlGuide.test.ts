import { describe, expect, it } from 'vitest';
import { findPart, PARTS } from '../features/controller-guide/layout';
import { partsOfEntry } from '../features/controller-guide/partsOfEntry';
import {
  CONTROL_GUIDE,
  entryForPart,
  findGuideEntry,
  GUIDE_GROUPS,
  lessonsFor,
  searchGuide,
  whereIs,
} from './controlGuide';
import { CONTROLS } from './controls';

const idFor = (partId: string) => {
  const part = findPart(partId);
  return part && entryForPart(part)?.id;
};

describe('the controller guide', () => {
  it('explains every control, each at an address with the same id', () => {
    for (const { id } of CONTROLS) expect(findGuideEntry(id)?.controlId, id).toBe(id);
    expect(new Set(CONTROL_GUIDE.map(({ id }) => id)).size).toBe(CONTROL_GUIDE.length);
    for (const group of GUIDE_GROUPS) {
      expect(CONTROL_GUIDE.some((entry) => entry.group === group)).toBe(true);
    }
  });

  it.each(CONTROL_GUIDE)('$id has a place, a lesson and lit parts on both decks', (entry) => {
    expect(whereIs(entry)).not.toBe('');
    expect(lessonsFor(entry)[0]?.number).toBe(entry.lesson);
    for (const deck of ['A', 'B'] as const) {
      const parts = partsOfEntry(entry, deck);
      expect(parts.length).toBeGreaterThan(0);
      for (const id of parts) expect(findPart(id), id).toBeDefined();
    }
  });

  it('answers a tap on every part of the drawing', () => {
    for (const part of PARTS) expect(entryForPart(part), part.id).toBeDefined();
  });

  it.each([
    ['B.jogTop', 'jog-wheel'],
    ['A.jogRing', 'jog-ring'],
    ['A.mode2', 'pad-loop-roll'],
    ['A.pad6', 'pads'],
    ['B.low', 'eq'],
    ['A.shift', 'shift'],
  ])('opens the right entry for %s', (partId, id) => {
    expect(idFor(partId)).toBe(id);
  });

  it('has all eight pad modes', () => {
    const titles = CONTROL_GUIDE.flatMap(({ title }) => /^Pad mode (\d)/.exec(title)?.[1] ?? []);
    expect(titles).toEqual(['1', '2', '3', '4', '5', '6', '7', '8']);
  });
});

describe('searchGuide', () => {
  it.each([
    ['LOW', 'eq'],
    ['jog wheel', 'jog-wheel'],
    ['SHIFT', 'shift'],
    ['hot cue', 'pad-hot-cue'],
    ['headphones', 'headphone-volume'],
    ['bass', 'eq'],
    ['scratch', 'jog-wheel'],
    ['cue', 'cue'],
    ['beat jump', 'pad-beat-jump'],
  ])('puts the best answer for "%s" near the top', (query, id) => {
    const top = searchGuide(query).slice(0, 3);
    expect(top.map((entry) => entry.id)).toContain(id);
  });

  it('finds nothing for a word that is not there', () => {
    expect(searchGuide('zzz')).toEqual([]);
  });
});
