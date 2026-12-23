import { useEffect } from 'react';
import { Link, useParams } from 'react-router';
import { findLesson, findModule } from '../../content/modules';
import { NotFoundPage } from '../not-found/NotFoundPage';
import { UpcomingPage } from '../placeholders/UpcomingPage';
import { UPCOMING } from '../placeholders/upcoming';
import { useProgress } from '../progress/progressContext';
import styles from './ModulePage.module.css';

/** Remembers the learner's place. The lesson content itself arrives in Milestone 3. */
export function LessonPage() {
  const { lessonId } = useParams();
  const { openLesson } = useProgress();
  const lesson = findLesson(lessonId);
  const module = findModule(lesson?.moduleId);

  const knownLessonId = lesson?.id;
  useEffect(() => {
    if (knownLessonId) openLesson(knownLessonId);
  }, [knownLessonId, openLesson]);

  if (!lesson || !module) return <NotFoundPage />;
  return (
    <>
      <p className={styles.position}>
        <Link to={`/learn/${module.id}`}>{module.title}</Link>
        <span>Lesson {lesson.number}</span>
      </p>
      <UpcomingPage {...UPCOMING.lesson} title={lesson.title} />
    </>
  );
}
