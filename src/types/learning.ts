/** "locked" means an earlier module is recommended first. Learners can still open it. */
export type ModuleStatus = 'locked' | 'available' | 'in-progress' | 'completed';

export interface LessonSummary {
  id: string;
  moduleId: string;
  /** Position shown to learners, such as "6.3". */
  number: string;
  title: string;
}

export interface LearningModule {
  id: string;
  number: number;
  title: string;
  outcome: string;
  /** Module ids to finish first. */
  prerequisites: readonly string[];
  lessons: readonly LessonSummary[];
}
