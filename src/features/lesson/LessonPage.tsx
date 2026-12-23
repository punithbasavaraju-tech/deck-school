import { useEffect } from 'react';
import { Link, useParams } from 'react-router';
import { PageHeader } from '../../components/ui/PageHeader';
import { findLessonContent } from '../../content/lessons';
import { findLesson, findModule } from '../../content/modules';
import { NotFoundPage } from '../not-found/NotFoundPage';
import { useProgress } from '../progress/progressContext';
import { LessonBody } from './LessonBody';
import styles from './LessonPage.module.css';

export function LessonPage() {
  const { lessonId } = useParams();
  const { openLesson } = useProgress();
  const lesson = findLesson(lessonId);
  const module = findModule(lesson?.moduleId);

  const knownLessonId = lesson?.id;
  useEffect(() => {
    if (knownLessonId) openLesson(knownLessonId);
  }, [knownLessonId, openLesson]);

  const content = findLessonContent(lessonId);
  if (!lesson || !module || !content) return <NotFoundPage />;
  return (
    <>
      <p className={styles.position}>
        <Link to={`/learn/${module.id}`}>{module.title}</Link>
        <span>Lesson {lesson.number}</span>
      </p>
      <PageHeader title={lesson.title} intro={content.objective} />
      <LessonBody key={lesson.id} content={content} />
    </>
  );
}
