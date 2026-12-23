import { createContext, useContext } from 'react';
import type { AnswerResult, UserProgress } from './progress';

export interface ProgressContextValue {
  progress: UserProgress;
  /** True after the browser refused to save, for example in some private windows. */
  saveFailed: boolean;
  openLesson: (lessonId: string) => void;
  completeLesson: (lessonId: string) => void;
  recordAnswer: (questionId: string, result: AnswerResult) => void;
  /** Ticks an item of a lesson or session. */
  tick: (ownerId: string, item: number, ticked: boolean) => void;
  finishSession: (sessionId: string) => void;
  /** Swaps in other progress: a loaded copy, or an empty one to start again. */
  replaceProgress: (progress: UserProgress) => void;
}

export const ProgressContext = createContext<ProgressContextValue | null>(null);

export function useProgress(): ProgressContextValue {
  const value = useContext(ProgressContext);
  if (!value) throw new Error('useProgress must be used inside ProgressProvider.');
  return value;
}
