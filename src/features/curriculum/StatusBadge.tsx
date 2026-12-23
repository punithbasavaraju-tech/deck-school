import { Circle, CircleCheck, CircleDashed, CircleDot, type LucideIcon } from 'lucide-react';
import type { LearningModule } from '../../types/learning';
import { getModuleStatus, unfinishedPrerequisites, type UserProgress } from '../progress/progress';
import styles from './StatusBadge.module.css';

const ICONS: Record<ReturnType<typeof getModuleStatus>, LucideIcon> = {
  completed: CircleCheck,
  'in-progress': CircleDot,
  available: Circle,
  locked: CircleDashed,
};

function describe(progress: UserProgress, module: LearningModule): string {
  switch (getModuleStatus(progress, module)) {
    case 'completed':
      return 'Completed';
    case 'in-progress':
      return 'In progress';
    case 'available':
      return 'Ready to start';
    case 'locked': {
      const first = unfinishedPrerequisites(progress, module).map((other) => other.number);
      return `Best after module ${first.join(' and ')}`;
    }
  }
}

export function StatusBadge({
  progress,
  module,
}: {
  progress: UserProgress;
  module: LearningModule;
}) {
  const status = getModuleStatus(progress, module);
  const Icon = ICONS[status];
  return (
    <span className={styles.badge} data-status={status}>
      <Icon aria-hidden="true" size={18} />
      {describe(progress, module)}
    </span>
  );
}
