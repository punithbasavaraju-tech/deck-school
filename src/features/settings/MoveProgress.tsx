import { useId, useState } from 'react';
import type { UserProgress } from '../progress/progress';
import { useProgress } from '../progress/progressContext';
import { fromCode, toCode } from './progressCode';
import styles from './SettingsPage.module.css';

/** Moves progress as a piece of text, because the app has no accounts and no server. */
export function MoveProgress() {
  const id = useId();
  const { progress, replaceProgress } = useProgress();
  const [copied, setCopied] = useState<string>();
  const [message, setMessage] = useState<string>();
  const [pasted, setPasted] = useState('');
  const [found, setFound] = useState<UserProgress>();
  const code = toCode(progress);

  async function copy() {
    try {
      await navigator.clipboard.writeText(code);
      setCopied('Copied. Send it to yourself and paste it on the other device.');
    } catch {
      setCopied('Your browser did not allow copying. Select the code above and copy it by hand.');
    }
  }

  return (
    <div className={styles.move}>
      <div>
        <h3>1. Copy from here</h3>
        <label htmlFor={`${id}-code`}>Your progress code</label>
        <textarea
          id={`${id}-code`}
          readOnly
          rows={3}
          value={code}
          onFocus={(event) => {
            event.target.select();
          }}
        />
        <button type="button" className="button" onClick={() => void copy()}>
          Copy the code
        </button>
        <p role="status">{copied}</p>
        <p>Your own songs are not in the code. Add them again on the other device.</p>
      </div>
      <form
        onSubmit={(event) => {
          event.preventDefault();
          const next = fromCode(pasted);
          setFound(next);
          setMessage(
            next
              ? undefined
              : 'That is not a complete progress code. Copy all of it and try again.',
          );
        }}
      >
        <h3>2. Paste on the other device</h3>
        <label htmlFor={`${id}-paste`}>Code from your other device</label>
        <textarea
          id={`${id}-paste`}
          rows={3}
          value={pasted}
          onChange={(event) => {
            setPasted(event.target.value);
            setFound(undefined);
          }}
        />
        {found ? (
          <div className={styles.confirm}>
            <p>
              The code has {found.completedLessonIds.length} completed lessons. It replaces the{' '}
              {progress.completedLessonIds.length} on this device.
            </p>
            <button
              type="button"
              className="button"
              onClick={() => {
                replaceProgress(found);
                setFound(undefined);
                setPasted('');
                setMessage('Your progress is loaded.');
              }}
            >
              Replace my progress
            </button>
          </div>
        ) : (
          <button type="submit" className="button buttonQuiet" disabled={pasted.trim() === ''}>
            Check the code
          </button>
        )}
        <p role="status">{message}</p>
      </form>
    </div>
  );
}
