import { useProgress } from '../../features/progress/progressContext';
import { applyUpdate, useUpdateReady } from '../../features/offline/appUpdate';
import styles from './Notices.module.css';

/** Messages about the whole app, shown above every page. */
export function Notices() {
  const { saveFailed } = useProgress();
  const updateReady = useUpdateReady();
  return (
    <div role="status">
      {saveFailed && (
        <p className={`${styles.notice ?? ''} ${styles.warning ?? ''}`}>
          Your browser is not letting DECK SCHOOL save. Your place will be lost when you close this
          page. A private window or full storage can cause this.
        </p>
      )}
      {updateReady && (
        <div className={styles.notice}>
          <p>A new version of DECK SCHOOL is ready. Your progress stays.</p>
          <button type="button" className="button" onClick={applyUpdate}>
            Update now
          </button>
        </div>
      )}
    </div>
  );
}
