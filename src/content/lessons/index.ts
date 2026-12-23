import type { LessonContent } from '../../types/lesson';
import { MODULE_01 } from './module01';

export const LESSON_CONTENT: readonly LessonContent[] = [...MODULE_01];

/** Undefined for lessons that are planned but not written yet. */
export function findLessonContent(lessonId: string): LessonContent | undefined {
  return LESSON_CONTENT.find((content) => content.lessonId === lessonId);
}
