import { beforeEach, describe, expect, it, vi } from 'vitest';
import { LESSONS, MODULES } from '../../content/modules';
import {
  EMPTY_PROGRESS,
  getModuleStatus,
  getUpcomingLessons,
  overallPercent,
  parseProgress,
  type UserProgress,
} from './progress';
import { localProgressStorage, PROGRESS_KEY } from './progressStorage';

const ids = LESSONS.map((lesson) => lesson.id);
const upcoming = (progress: UserProgress) => getUpcomingLessons(progress).map(({ id }) => id);
const statuses = (progress: UserProgress) =>
  MODULES.slice(0, 3).map((module) => getModuleStatus(progress, module));

describe('module status', () => {
  it('starts with only the first module ready', () => {
    expect(statuses(EMPTY_PROGRESS)).toEqual(['available', 'locked', 'locked']);
  });

  it('makes the next module ready once one is complete', () => {
    expect(statuses({ completedLessonIds: ids.slice(0, 6) })).toEqual([
      'completed',
      'available',
      'locked',
    ]);
  });

  it('counts an opened or partly finished module as in progress', () => {
    expect(
      statuses({ completedLessonIds: ids.slice(0, 1), currentLessonId: 'lesson-3-1' }),
    ).toEqual(['in-progress', 'locked', 'in-progress']);
  });
});

describe('next lesson', () => {
  it('starts at the beginning and stays on an unfinished lesson', () => {
    expect(upcoming(EMPTY_PROGRESS)).toEqual(['lesson-1-1', 'lesson-1-2']);
    expect(upcoming({ completedLessonIds: [], currentLessonId: 'lesson-4-2' })).toEqual([
      'lesson-4-2',
      'lesson-4-3',
    ]);
  });

  it('moves past finished lessons and returns to skipped ones at the end', () => {
    expect(upcoming({ completedLessonIds: ['lesson-1-1'], currentLessonId: 'lesson-1-1' })[0]).toBe(
      'lesson-1-2',
    );
    const allButOne = ids.filter((id) => id !== 'lesson-2-3');
    expect(upcoming({ completedLessonIds: allButOne, currentLessonId: 'lesson-12-8' })).toEqual([
      'lesson-2-3',
    ]);
  });

  it('has nothing left when the course is finished', () => {
    expect(upcoming({ completedLessonIds: ids })).toEqual([]);
  });
});

describe('overall progress', () => {
  it('shows 100% only when every lesson is done', () => {
    expect(overallPercent({ completedLessonIds: ids.slice(1) })).toBe(98);
    expect(overallPercent({ completedLessonIds: ids })).toBe(100);
  });
});

describe('saved progress', () => {
  beforeEach(() => {
    localStorage.clear();
    vi.restoreAllMocks();
  });

  it('survives a reload', () => {
    const progress = { completedLessonIds: ['lesson-1-1'], currentLessonId: 'lesson-1-2' };
    expect(localProgressStorage.save(progress)).toBe(true);
    expect(localProgressStorage.load()).toEqual(progress);
  });

  it.each(['not json', 'null', '[]', '"text"', '{"completedLessonIds":5}'])(
    'starts fresh from unreadable data: %s',
    (saved) => {
      localStorage.setItem(PROGRESS_KEY, saved);
      expect(localProgressStorage.load()).toEqual(EMPTY_PROGRESS);
    },
  );

  it('keeps valid lessons and drops unknown or repeated ones', () => {
    expect(
      parseProgress({
        completedLessonIds: ['lesson-1-1', 'lesson-1-1', 'lesson-99-1', 7],
        currentLessonId: 'gone',
      }),
    ).toEqual({ completedLessonIds: ['lesson-1-1'] });
  });

  it('reports a failed save instead of crashing', () => {
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new Error('full');
    });
    expect(localProgressStorage.save(EMPTY_PROGRESS)).toBe(false);
  });
});
