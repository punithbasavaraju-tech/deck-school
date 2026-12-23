import { Link } from 'react-router';
import { MAX_PRACTICE_TRACKS } from '../../config/product';
import styles from './LibraryStatus.module.css';
import { nameOf } from './library';
import type { Slot } from './types';

/** Always draws exactly four slots, whatever it is given. */
export function LibraryStatus({ slots }: { slots: readonly Slot[] | undefined }) {
  const names = Array.from({ length: MAX_PRACTICE_TRACKS }, (_, index) => nameOf(slots?.[index]));
  const used = names.filter(Boolean).length;
  return (
    <section className={styles.library} aria-labelledby="library-heading">
      <div className={styles.heading}>
        <h2 id="library-heading">Practice library</h2>
        <p>{slots ? `${String(used)} of ${String(MAX_PRACTICE_TRACKS)} tracks` : 'Opening…'}</p>
      </div>
      <ol className={styles.slots}>
        {names.map((name, index) => (
          <li key={index} data-empty={!name || undefined}>
            <span className={styles.number} aria-hidden="true">
              {index + 1}
            </span>
            <span className={styles.name}>{name ?? 'Empty slot'}</span>
          </li>
        ))}
      </ol>
      <p className={styles.note}>
        You practise with a small set of up to {MAX_PRACTICE_TRACKS} tracks.{' '}
        <Link to="/practice-library">Open the practice library to use your own</Link>
      </p>
    </section>
  );
}
