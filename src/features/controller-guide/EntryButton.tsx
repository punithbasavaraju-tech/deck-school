import { ChevronRight } from 'lucide-react';
import type { GuideEntry } from '../../content/controlGuide';
import styles from './EntryButton.module.css';

interface Props {
  entry: GuideEntry;
  current?: boolean;
  onChoose: (entry: GuideEntry) => void;
}

export function EntryButton({ entry, current = false, onChoose }: Props) {
  return (
    <button
      type="button"
      className={styles.entry}
      aria-current={current || undefined}
      onClick={() => {
        onChoose(entry);
      }}
    >
      <span>{entry.title}</span>
      <ChevronRight aria-hidden="true" size={18} />
    </button>
  );
}
