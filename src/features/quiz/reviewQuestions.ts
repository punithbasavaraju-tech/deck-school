import { LESSON_CONTENT } from '../../content/lessons';
import type { QuizQuestion } from '../../types/lesson';
import { isLessonComplete, type UserProgress } from '../progress/progress';

export interface ReviewItem {
  lessonId: string;
  question: QuizQuestion;
}

export const REVIEW_LENGTH = 6;

/**
 * Questions worth asking now: first those last answered wrong, then new ones and then known ones
 * from finished lessons. A learner who has finished nothing gets the first lessons.
 */
export function reviewQuestions(
  progress: UserProgress,
  mix: <T>(items: readonly T[]) => T[],
): ReviewItem[] {
  const all = LESSON_CONTENT.flatMap(({ lessonId, quiz }) =>
    quiz.map((question) => ({ lessonId, question })),
  );
  const resultOf = ({ question }: ReviewItem) => progress.answers?.[question.id];
  const learned = all.filter(({ lessonId }) => isLessonComplete(progress, lessonId));
  const pool = learned.length > 0 ? learned : all.slice(0, REVIEW_LENGTH);
  return [
    ...mix(all.filter((item) => resultOf(item) === 'wrong')),
    ...mix(pool.filter((item) => resultOf(item) === undefined)),
    ...mix(pool.filter((item) => resultOf(item) === 'right')),
  ].slice(0, REVIEW_LENGTH);
}
