import { describe, expect, it } from 'vitest';
import { LESSONS, MODULES } from './modules';

describe('curriculum', () => {
  it('has 12 modules in order, each building on the one before', () => {
    expect(MODULES.map((module) => module.number)).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]);
    expect(MODULES[0]?.prerequisites).toEqual([]);
    MODULES.slice(1).forEach((module, index) => {
      expect(module.prerequisites).toEqual([MODULES[index]?.id]);
    });
  });

  it('has every lesson from the curriculum document, with unique ids', () => {
    expect(MODULES.map((module) => module.lessons.length)).toEqual([
      6, 6, 6, 6, 6, 7, 6, 6, 7, 9, 6, 8,
    ]);
    expect(new Set(LESSONS.map((lesson) => lesson.id)).size).toBe(79);
  });
});
