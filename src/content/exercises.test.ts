import { describe, expect, it } from 'vitest';
import { readRegions } from '../features/djuced-screen/regions';
import { findExercise } from './exercises';
import { findLessonContent } from './lessons';
import { LESSONS } from './modules';

const lessonIds = LESSONS.map(({ id }) => id);

describe('lesson exercises', () => {
  it('gives every lesson an exercise', () => {
    expect(lessonIds).toHaveLength(79);
    expect(lessonIds.filter((id) => !findExercise(id))).toEqual([]);
  });

  it('only asks questions that have an answer', () => {
    for (const id of lessonIds) {
      const spec = findExercise(id);
      if (spec?.kind === 'choose') {
        for (const { ask, answer } of spec.prompts) {
          expect(spec.options[answer], `${id}: ${ask}`).toBeDefined();
        }
        if (spec.shape) expect(spec.shape).toHaveLength(spec.options.length);
      }
      if (spec?.kind === 'order') {
        expect(new Set(spec.items).size, id).toBe(spec.items.length);
        if (spec.levels) expect(spec.levels).toHaveLength(spec.items.length);
      }
    }
  });

  it('lights part of the DJUCED drawing in every lesson that uses DJUCED', () => {
    const dark = lessonIds.filter((id) => {
      const location = findLessonContent(id)?.djuced.location ?? '';
      return readRegions(location).length === 0;
    });
    // Lesson 6.6 asks the learner to look away from the screen.
    expect(dark).toEqual(['lesson-6-6']);
  });
});
