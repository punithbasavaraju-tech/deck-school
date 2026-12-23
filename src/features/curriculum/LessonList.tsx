import { Circle, CircleCheck } from 'lucide-react';
import { Link } from 'react-router';
import type { LessonSummary } from '../../types/learning';
import { isLessonComplete, type UserProgress } from '../progress/progress';
import styles from './LessonList.module.css';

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
              {complete && <span className={styles.done}>Done</span>}
              {!complete && lesson.id === progress.currentLessonId && (
                <span className={styles.done}>You are here</span>
              )}
            </Link>
          </li>
        );
      })}
    </ol>
  );
}
