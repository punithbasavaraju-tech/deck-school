import { Link } from 'react-router';
import styles from './Message.module.css';

export function PageError({ onRetry }: { onRetry: () => void }) {
  return (
    <div className={styles.message} role="alert">
      <h1>This page could not be shown</h1>
      <p>Something went wrong here. The rest of the app still works.</p>
      <div className={styles.actions}>
        <button type="button" className="button" onClick={onRetry}>
          Try again
        </button>
        <Link className="button buttonQuiet" to="/">
          Go to the dashboard
        </Link>
      </div>
    </div>
  );
}
