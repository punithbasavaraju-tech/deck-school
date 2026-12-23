import { Link } from 'react-router';
import type { LearningModule } from '../../types/learning';
import { countCompleted, type UserProgress } from '../progress/progress';
import styles from './ModuleCard.module.css';
import { StatusBadge } from './StatusBadge';

export function ModuleCard({
  module,
  progress,
}: {
  module: LearningModule;
  progress: UserProgress;
}) {
  const completed = countCompleted(progress, module.lessons);
  const total = module.lessons.length;
  return (
    <article className={styles.card}>
      <span className={styles.number} aria-hidden="true">
        {String(module.number).padStart(2, '0')}
      </span>
      <div className={styles.body}>
        <h3>
          <Link to={`/learn/${module.id}`}>
            <span className="visuallyHidden">Module {module.number}: </span>
            {module.title}
          </Link>
        </h3>
        <p>{module.outcome}</p>
        <div className={styles.meta}>
          <StatusBadge module={module} progress={progress} />
          <span>
            {completed > 0
              ? `${String(completed)} of ${String(total)} lessons`
              : `${String(total)} lessons`}
          </span>
        </div>
      </div>
    </article>
  );
}
