import { PageHeader } from '../../components/ui/PageHeader';
import { LESSONS, MODULES } from '../../content/modules';
import { getUpcomingLessons } from '../progress/progress';
import { useProgress } from '../progress/progressContext';
import styles from './LearningPathPage.module.css';
import { LessonList } from './LessonList';
import { StatusBadge } from './StatusBadge';

export function LearningPathPage() {
  const { progress } = useProgress();
  const openModuleId = getUpcomingLessons(progress)[0]?.moduleId;
  return (
    <>
      <PageHeader
        title="Learning path"
        intro={`${String(MODULES.length)} modules and ${String(LESSONS.length)} short lessons, from your first look at the controller to your own DJ set. Follow the order for the best results, or open any lesson you like.`}
      />
      <ol className={styles.modules}>
        {MODULES.map((module) => (
          <li key={module.id}>
            <details open={module.id === openModuleId}>
              <summary>
                <span className={styles.number} aria-hidden="true">
                  {String(module.number).padStart(2, '0')}
                </span>
                <span className={styles.heading}>
                  <h2>
                    <span className="visuallyHidden">Module {module.number}: </span>
                    {module.title}
                  </h2>
                  <StatusBadge module={module} progress={progress} />
                </span>
              </summary>
              <div className={styles.content}>
                <p>{module.outcome}</p>
                <LessonList lessons={module.lessons} progress={progress} />
              </div>
            </details>
          </li>
        ))}
      </ol>
    </>
  );
}
