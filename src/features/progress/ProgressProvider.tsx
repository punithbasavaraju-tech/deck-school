import { type ReactNode, useCallback, useMemo, useState } from 'react';
import { withCurrentLesson } from './progress';
import { ProgressContext } from './progressContext';
import type { ProgressStorage } from './progressStorage';

interface Props {
  storage: ProgressStorage;
  children: ReactNode;
}

export function ProgressProvider({ storage, children }: Props) {
  const [progress, setProgress] = useState(() => storage.load());
  const [saveFailed, setSaveFailed] = useState(false);

  const openLesson = useCallback(
    (lessonId: string) => {
      const next = withCurrentLesson(progress, lessonId);
      if (next === progress) return;
      setProgress(next);
      setSaveFailed(!storage.save(next));
    },
    [progress, storage],
  );

  const value = useMemo(
    () => ({ progress, saveFailed, openLesson }),
    [progress, saveFailed, openLesson],
  );
  return <ProgressContext value={value}>{children}</ProgressContext>;
}
