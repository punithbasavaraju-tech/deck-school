import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router';
import { ProgressBar } from '../../components/ui/ProgressBar';
import { findModule, LESSONS, MODULES } from '../../content/modules';
import {
  countCompleted,
  getUpcomingLessons,
  overallPercent,
  type UserProgress,
} from '../progress/progress';
import styles from './ContinueCard.module.css';

export function ContinueCard({ progress }: { progress: UserProgress }) {
  const percent = overallPercent(progress);
  const summary = `${String(countCompleted(progress, LESSONS))} of ${String(LESSONS.length)} lessons complete`;
  return (
    <section className={styles.card} aria-labelledby="continue-heading">
      <NextLesson progress={progress} />
      <div className={styles.overall}>
        <p className={styles.percent}>{percent}%</p>
        <ProgressBar label="Overall progress" percent={percent} description={summary} />
        <p>{summary}</p>
      </div>
    </section>
  );
}

function NextLesson({ progress }: { progress: UserProgress }) {
  const [lesson, following] = getUpcomingLessons(progress);
  const module = findModule(lesson?.moduleId);

  if (!lesson || !module) {
    return (
      <div className={styles.next}>
        <h2 id="continue-heading">You finished all {MODULES.length} modules</h2>
        <p>Go back to any lesson to keep your skills fresh.</p>
        <Link className="button" to="/learn">
          Review the lessons
        </Link>
      </div>
    );
  }

  const isNewLearner =
    progress.completedLessonIds.length === 0 && progress.currentLessonId === undefined;
  return (
    <div className={styles.next}>
      <p className={styles.kicker}>{isNewLearner ? 'Start here' : 'Continue learning'}</p>
      <h2 id="continue-heading">{lesson.title}</h2>
      <p>
        Lesson {lesson.number} in {module.title}
      </p>
      <Link className="button" to={`/lesson/${lesson.id}`}>
        {isNewLearner ? 'Start first lesson' : 'Go to lesson'}
        <ArrowRight aria-hidden="true" size={20} />
      </Link>
      {following && (
        <p className={styles.following}>
          After that: {following.number} {following.title}
        </p>
      )}
    </div>
  );
}
