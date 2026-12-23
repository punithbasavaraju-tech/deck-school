import { findModule } from '../../content/modules';
import { type PracticeSession, SESSIONS } from '../../content/sessions';
import { getModuleStatus, type UserProgress } from '../progress/progress';

export const timesDone = (progress: UserProgress, { id }: PracticeSession): number =>
  progress.sessions?.[id]?.timesDone ?? 0;

/** True once the learner has begun the module that teaches the session, or everything before it. */
export function isSessionReady(progress: UserProgress, session: PracticeSession): boolean {
  const module = findModule(session.moduleId);
  return module !== undefined && getModuleStatus(progress, module) !== 'locked';
}

/** The session practised least so far. Between equals, the most recent module wins. */
export function suggestSession(progress: UserProgress): PracticeSession | undefined {
  return SESSIONS.filter((session) => isSessionReady(progress, session)).reduce<
    PracticeSession | undefined
  >(
    (best, session) =>
      best && timesDone(progress, best) < timesDone(progress, session) ? best : session,
    undefined,
  );
}
