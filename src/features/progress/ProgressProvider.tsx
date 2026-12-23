import { type ReactNode, useCallback, useMemo, useState } from 'react';
import { type UserProgress, withCurrentLesson, withLessonComplete } from './progress';
import { ProgressContext } from './progressContext';
import type { ProgressStorage } from './progressStorage';

interface Props {
  storage: ProgressStorage;
  children: ReactNode;
}

export function ProgressProvider({ storage, children }: Props) {
  const [progress, setProgress] = useState(() => storage.load());
  const [saveFailed, setSaveFailed] = useState(false);

  const update = useCallback(
    (next: UserProgress) => {
      if (next === progress) return;
      setProgress(next);
      setSaveFailed(!storage.save(next));
    },
    [progress, storage],
  );

  const value = useMemo(
    () => ({
      progress,
      saveFailed,
      openLesson: (lessonId: string) => {
        update(withCurrentLesson(progress, lessonId));
      },
      completeLesson: (lessonId: string) => {
        update(withLessonComplete(progress, lessonId));
      },
    }),
    [progress, saveFailed, update],
  );
  return <ProgressContext value={value}>{children}</ProgressContext>;
}
