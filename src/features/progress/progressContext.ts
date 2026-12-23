import { createContext, useContext } from 'react';
import type { UserProgress } from './progress';

export interface ProgressContextValue {
  progress: UserProgress;
  /** True after the browser refused to save, for example in some private windows. */
  saveFailed: boolean;
  openLesson: (lessonId: string) => void;
  completeLesson: (lessonId: string) => void;
}

export const ProgressContext = createContext<ProgressContextValue | null>(null);

export function useProgress(): ProgressContextValue {
  const value = useContext(ProgressContext);
  if (!value) throw new Error('useProgress must be used inside ProgressProvider.');
  return value;
}
