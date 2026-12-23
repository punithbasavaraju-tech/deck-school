import { findLesson, LESSONS, MODULES } from '../../content/modules';
import type { LearningModule, LessonSummary, ModuleStatus } from '../../types/learning';

export interface UserProgress {
  completedLessonIds: readonly string[];
  /** The lesson the learner opened most recently. */
  currentLessonId?: string;
  updatedAt?: string;
}

export const EMPTY_PROGRESS: UserProgress = { completedLessonIds: [] };

/** Keeps whatever is valid in saved data and drops the rest, so bad data never breaks the app. */
export function parseProgress(value: unknown): UserProgress {
  if (typeof value !== 'object' || value === null) return EMPTY_PROGRESS;
  const saved = value as Record<string, unknown>;
  const isLessonId = (id: unknown): id is string =>
    typeof id === 'string' && findLesson(id) !== undefined;

  const completed = Array.isArray(saved.completedLessonIds)
    ? saved.completedLessonIds.filter(isLessonId)
    : [];
  return {
    completedLessonIds: [...new Set(completed)],
    ...(isLessonId(saved.currentLessonId) && { currentLessonId: saved.currentLessonId }),
    ...(typeof saved.updatedAt === 'string' && { updatedAt: saved.updatedAt }),
  };
}

export function withCurrentLesson(progress: UserProgress, lessonId: string): UserProgress {
  if (progress.currentLessonId === lessonId) return progress;
  return { ...progress, currentLessonId: lessonId, updatedAt: new Date().toISOString() };
}

export function withLessonComplete(progress: UserProgress, lessonId: string): UserProgress {
  if (isLessonComplete(progress, lessonId)) return progress;
  return {
    ...progress,
    completedLessonIds: [...progress.completedLessonIds, lessonId],
    updatedAt: new Date().toISOString(),
  };
}

export function isLessonComplete(progress: UserProgress, lessonId: string): boolean {
  return progress.completedLessonIds.includes(lessonId);
}

export function countCompleted(progress: UserProgress, lessons: readonly LessonSummary[]): number {
  return lessons.filter((lesson) => isLessonComplete(progress, lesson.id)).length;
}

/** Rounds down, so 100% only ever means every lesson is done. */
export function overallPercent(progress: UserProgress): number {
  return Math.floor((countCompleted(progress, LESSONS) / LESSONS.length) * 100);
}

export function getModuleStatus(progress: UserProgress, module: LearningModule): ModuleStatus {
  const completed = countCompleted(progress, module.lessons);
  if (completed === module.lessons.length) return 'completed';
  if (completed > 0 || module.lessons.some((lesson) => lesson.id === progress.currentLessonId)) {
    return 'in-progress';
  }
  return unfinishedPrerequisites(progress, module).length === 0 ? 'available' : 'locked';
}

export function unfinishedPrerequisites(
  progress: UserProgress,
  module: LearningModule,
): LearningModule[] {
  return MODULES.filter(
    (other) =>
      module.prerequisites.includes(other.id) &&
      countCompleted(progress, other.lessons) < other.lessons.length,
  );
}

/**
 * The lesson to do now, then the one after it. Starts from the last opened lesson, moves
 * forward past finished ones and wraps round to anything skipped earlier.
 */
export function getUpcomingLessons(progress: UserProgress): LessonSummary[] {
  const start = Math.max(
    0,
    LESSONS.findIndex((lesson) => lesson.id === progress.currentLessonId),
  );
  return [...LESSONS.slice(start), ...LESSONS.slice(0, start)]
    .filter((lesson) => !isLessonComplete(progress, lesson.id))
    .slice(0, 2);
}
