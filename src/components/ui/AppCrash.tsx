import styles from './Message.module.css';

/** Last-resort screen. It avoids the router because the router may be what failed. */
export function AppCrash() {
  return (
    <main className={styles.fullPage} role="alert">
      <h1>DECK SCHOOL stopped working</h1>
      <p>Something went wrong while opening the app. Reloading usually fixes it.</p>
      <button
        type="button"
        className="button"
        onClick={() => {
          window.location.reload();
        }}
      >
        Reload the app
      </button>
    </main>
  );
}
