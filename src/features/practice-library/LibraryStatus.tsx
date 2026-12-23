import { Link } from 'react-router';
import { MAX_PRACTICE_TRACKS } from '../../config/product';
import styles from './LibraryStatus.module.css';
import type { PracticeTrackSummary } from './types';

/** Always draws exactly four slots, whatever it is given. */
export function LibraryStatus({ tracks }: { tracks: readonly PracticeTrackSummary[] }) {
  const slots = Array.from({ length: MAX_PRACTICE_TRACKS }, (_, index) => tracks[index]);
  const used = slots.filter(Boolean).length;
  return (
    <section className={styles.library} aria-labelledby="library-heading">
      <div className={styles.heading}>
        <h2 id="library-heading">Practice library</h2>
        <p>
          {used} of {MAX_PRACTICE_TRACKS} tracks
        </p>
      </div>
      <ol className={styles.slots}>
        {slots.map((track, index) => (
          <li key={track?.id ?? `empty-${String(index)}`} data-empty={!track || undefined}>
            <span className={styles.number} aria-hidden="true">
              {index + 1}
            </span>
            <span className={styles.name}>{track?.displayName ?? 'Empty slot'}</span>
          </li>
        ))}
      </ol>
      <p className={styles.note}>
        You practise with a small set of up to {MAX_PRACTICE_TRACKS} tracks.{' '}
        <Link to="/practice-library">About the practice library</Link>
      </p>
    </section>
  );
}
