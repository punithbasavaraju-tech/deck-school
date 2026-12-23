import { EMPTY_PROGRESS, parseProgress, type UserProgress } from './progress';

export interface ProgressStorage {
  load: () => UserProgress;
  /** Returns false when the browser refuses to save. */
  save: (progress: UserProgress) => boolean;
}

export const PROGRESS_KEY = 'deck-school:progress';

export const localProgressStorage: ProgressStorage = {
  load() {
    try {
      const saved = localStorage.getItem(PROGRESS_KEY);
      return saved === null ? EMPTY_PROGRESS : parseProgress(JSON.parse(saved));
    } catch {
      return EMPTY_PROGRESS;
    }
  },
  save(progress) {
    try {
      localStorage.setItem(PROGRESS_KEY, JSON.stringify(progress));
      return true;
    } catch {
      return false;
    }
  },
};
