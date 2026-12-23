import { findLesson, LESSONS, MODULES } from '../../content/modules';
import type { LearningModule, LessonSummary, ModuleStatus } from '../../types/learning';

export interface UserProgress {
  completedLessonIds: readonly string[];
  /** The lesson the learner opened most recently. */
  currentLessonId?: string;
  /** The latest result for each quiz question. */
  answers?: Readonly<Record<string, AnswerResult>>;
  /** Ticked items, as a lesson or session id and a position: "lesson-1-1:0". */
  ticks?: readonly string[];
  sessions?: Readonly<Record<string, SessionRecord>>;
  updatedAt?: string;
}

export type AnswerResult = 'right' | 'wrong';

export interface SessionRecord {
  timesDone: number;
  lastDoneAt: string;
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
  const answers = entriesOf(saved.answers).filter(
    (entry): entry is [string, AnswerResult] => entry[1] === 'right' || entry[1] === 'wrong',
  );
  const ticks = Array.isArray(saved.ticks)
    ? saved.ticks.filter((tick): tick is string => typeof tick === 'string')
    : [];
  const sessions = entriesOf(saved.sessions).filter((entry): entry is [string, SessionRecord] =>
    isSessionRecord(entry[1]),
  );
  return {
    completedLessonIds: [...new Set(completed)],
    ...(isLessonId(saved.currentLessonId) && { currentLessonId: saved.currentLessonId }),
    ...(answers.length > 0 && { answers: Object.fromEntries(answers) }),
    ...(ticks.length > 0 && { ticks: [...new Set(ticks)] }),
    ...(sessions.length > 0 && { sessions: Object.fromEntries(sessions) }),
    ...(typeof saved.updatedAt === 'string' && { updatedAt: saved.updatedAt }),
  };
}

function entriesOf(value: unknown): [string, unknown][] {
  return typeof value === 'object' && value !== null ? Object.entries(value) : [];
}

function isSessionRecord(value: unknown): value is SessionRecord {
  const { timesDone, lastDoneAt } = (value ?? {}) as Record<string, unknown>;
  return Number.isInteger(timesDone) && Number(timesDone) > 0 && typeof lastDoneAt === 'string';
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

export function withAnswer(
  progress: UserProgress,
  questionId: string,
  result: AnswerResult,
): UserProgress {
  if (progress.answers?.[questionId] === result) return progress;
  return {
    ...progress,
    answers: { ...progress.answers, [questionId]: result },
    updatedAt: new Date().toISOString(),
  };
}

/** How many of these questions were right at the last try. */
export function countRight(progress: UserProgress, questions: readonly { id: string }[]): number {
  return questions.filter(({ id }) => progress.answers?.[id] === 'right').length;
}

const tickKey = (ownerId: string, item: number) => `${ownerId}:${String(item)}`;

/** `ownerId` is the lesson or session that the ticked item belongs to. */
export function isTicked(progress: UserProgress, ownerId: string, item: number): boolean {
  return progress.ticks?.includes(tickKey(ownerId, item)) ?? false;
}

export function withTick(
  progress: UserProgress,
  ownerId: string,
  item: number,
  ticked: boolean,
): UserProgress {
  const key = tickKey(ownerId, item);
  const others = (progress.ticks ?? []).filter((tick) => tick !== key);
  return {
    ...progress,
    ticks: ticked ? [...others, key] : others,
    updatedAt: new Date().toISOString(),
  };
}

/** Counts a finished session and clears its ticks, so that it can be done again. */
export function withSessionDone(progress: UserProgress, sessionId: string): UserProgress {
  const now = new Date().toISOString();
  const timesDone = (progress.sessions?.[sessionId]?.timesDone ?? 0) + 1;
  return {
    ...progress,
    ticks: (progress.ticks ?? []).filter((tick) => !tick.startsWith(`${sessionId}:`)),
    sessions: { ...progress.sessions, [sessionId]: { timesDone, lastDoneAt: now } },
    updatedAt: now,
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
