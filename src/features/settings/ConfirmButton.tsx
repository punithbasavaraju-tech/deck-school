import { useState } from 'react';
import styles from './SettingsPage.module.css';

interface Props {
  label: string;
  question: string;
  confirm: string;
  onConfirm: () => void;
}

/** A button that asks once more before it deletes something. */
export function ConfirmButton({ label, question, confirm, onConfirm }: Props) {
  const [asking, setAsking] = useState(false);
  if (!asking) {
    return (
      <button
        type="button"
        className="button buttonQuiet"
        onClick={() => {
          setAsking(true);
        }}
      >
        {label}
      </button>
    );
  }
  return (
    <div className={styles.confirm} role="group" aria-label={label}>
      <p>{question}</p>
      <div className={styles.actions}>
        <button
          type="button"
          className="button"
          onClick={() => {
            setAsking(false);
            onConfirm();
          }}
        >
          {confirm}
        </button>
        <button
          type="button"
          className="button buttonQuiet"
          autoFocus
          onClick={() => {
            setAsking(false);
          }}
        >
          Cancel
        </button>
      </div>
    </div>
  );
}
