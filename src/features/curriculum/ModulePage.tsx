import { Link, useParams } from 'react-router';
import { PageHeader } from '../../components/ui/PageHeader';
import { findModule, MODULES } from '../../content/modules';
import { NotFoundPage } from '../not-found/NotFoundPage';
import { useProgress } from '../progress/progressContext';
import { LessonList } from './LessonList';
import styles from './ModulePage.module.css';
import { StatusBadge } from './StatusBadge';

export function ModulePage() {
  const { moduleId } = useParams();
  const { progress } = useProgress();
  const module = findModule(moduleId);
  if (!module) return <NotFoundPage />;

  return (
    <>
      <p className={styles.position}>
        <Link to="/learn">Learning path</Link>
        <span>
          Module {module.number} of {MODULES.length}
        </span>
      </p>
      <PageHeader title={module.title} intro={module.outcome} />
      <p className={styles.status}>
        <StatusBadge module={module} progress={progress} />
      </p>
      <section className={styles.lessons} aria-labelledby="lessons-heading">
        <h2 id="lessons-heading">Lessons</h2>
        <LessonList lessons={module.lessons} progress={progress} />
      </section>
    </>
  );
}
