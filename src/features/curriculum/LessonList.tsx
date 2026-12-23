import { Circle, CircleCheck } from 'lucide-react';
import { Link } from 'react-router';
import { findLessonContent } from '../../content/lessons';
import type { LessonSummary } from '../../types/learning';
import { isLessonComplete, type UserProgress } from '../progress/progress';
import styles from './LessonList.module.css';

function describe(lesson: LessonSummary, progress: UserProgress): string | undefined {
  if (isLessonComplete(progress, lesson.id)) return 'Done';
  if (!findLessonContent(lesson.id)) return 'Coming soon';
  if (lesson.id === progress.currentLessonId) return 'You are here';
  return undefined;
}

export function LessonList({
  lessons,
  progress,
}: {
  lessons: readonly LessonSummary[];
  progress: UserProgress;
}) {
  return (
    <ol className={styles.list}>
      {lessons.map((lesson) => {
        const complete = isLessonComplete(progress, lesson.id);
        const Icon = complete ? CircleCheck : Circle;
        return (
          <li key={lesson.id}>
            <Link to={`/lesson/${lesson.id}`} data-complete={complete || undefined}>
              <Icon aria-hidden="true" size={20} />
              <span className={styles.number}>{lesson.number}</span>
              <span className={styles.title}>{lesson.title}</span>
              <span className={styles.note}>{describe(lesson, progress)}</span>
            </Link>
          </li>
        );
      })}
    </ol>
  );
}
