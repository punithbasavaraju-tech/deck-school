import { type ReactNode, useMemo, useRef, useState } from 'react';
import {
  type UserProgress,
  withAnswer,
  withCurrentLesson,
  withLessonComplete,
  withSessionDone,
  withTick,
} from './progress';
import { ProgressContext, type ProgressContextValue } from './progressContext';
import type { ProgressStorage } from './progressStorage';

interface Props {
  storage: ProgressStorage;
  children: ReactNode;
}

export function ProgressProvider({ storage, children }: Props) {
  const [progress, setProgress] = useState(() => storage.load());
  const [saveFailed, setSaveFailed] = useState(false);
  // Two changes can come from one tap, and the second must build on the first.
  const latest = useRef(progress);

  const actions = useMemo(() => {
    const update = (change: (current: UserProgress) => UserProgress) => {
      const next = change(latest.current);
      if (next === latest.current) return;
      latest.current = next;
      setProgress(next);
      setSaveFailed(!storage.save(next));
    };
    return {
      openLesson: (lessonId) => {
        update((current) => withCurrentLesson(current, lessonId));
      },
      completeLesson: (lessonId) => {
        update((current) => withLessonComplete(current, lessonId));
      },
      recordAnswer: (questionId, result) => {
        update((current) => withAnswer(current, questionId, result));
      },
      tick: (ownerId, item, ticked) => {
        update((current) => withTick(current, ownerId, item, ticked));
      },
      finishSession: (sessionId) => {
        update((current) => withSessionDone(current, sessionId));
      },
      replaceProgress: (next) => {
        update(() => next);
      },
    } satisfies Partial<ProgressContextValue>;
  }, [storage]);

  const value = useMemo(
    () => ({ progress, saveFailed, ...actions }),
    [progress, saveFailed, actions],
  );
  return <ProgressContext value={value}>{children}</ProgressContext>;
}
