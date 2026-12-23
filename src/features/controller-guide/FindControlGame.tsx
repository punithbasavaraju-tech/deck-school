import { CircleCheck, Search } from 'lucide-react';
import { useState } from 'react';
import { DiagramPicker } from './DiagramPicker';
import styles from './FindControlGame.module.css';
import { findPart, type Part } from './layout';
import { targetsFor } from './targetsFor';
import { type View, viewOf } from './views';

interface Props {
  controlIds: readonly string[];
  limit?: number;
}

export function FindControlGame({ controlIds, limit = 5 }: Props) {
  const targets = targetsFor(controlIds, limit);
  const [round, setRound] = useState(0);
  const [view, setView] = useState<View>('left');
  const [miss, setMiss] = useState<Part>();
  const [misses, setMisses] = useState(0);
  const [found, setFound] = useState(false);

  const target = findPart(targets[round] ?? '');
  if (!target) {
    return (
      <div className={styles.game}>
        <p className={styles.done} role="status">
          <CircleCheck aria-hidden="true" size={24} />
          You found all {targets.length}. Now touch each one on your real controller.
        </p>
        <button
          type="button"
          className="button buttonQuiet"
          onClick={() => {
            setRound(0);
            setMisses(0);
          }}
        >
          Play again
        </button>
      </div>
    );
  }

  function next() {
    setRound(round + 1);
    setFound(false);
    setMiss(undefined);
    setMisses(0);
  }

  function guess(part: Part | undefined) {
    if (!part || !target || found) return;
    if (part.id === target.id) {
      setFound(true);
      setMiss(undefined);
    } else {
      setMiss(part);
      setMisses(misses + 1);
    }
  }

  const showHint = misses >= 2 && !found;
  const shownView = found || showHint ? viewOf(target) : view;
  return (
    <div className={styles.game}>
      <p className={styles.ask}>
        <Search aria-hidden="true" size={22} />
        <span>
          <small>
            Find it: {round + 1} of {targets.length}
          </small>
          Tap <strong>{target.name}</strong>
        </span>
      </p>
      <DiagramPicker
        view={shownView}
        onView={setView}
        highlights={found || showHint ? [{ partId: target.id }] : []}
        hint="Tap a control to answer."
        onPick={guess}
      />
      <p role="status" className={styles.result}>
        {found && 'Yes, that is it.'}
        {miss && !showHint && `That is ${miss.name}. Try again.`}
        {showHint && 'It is lit now. Tap it.'}
      </p>
      {found && (
        <button type="button" className="button" onClick={next}>
          {round + 1 < targets.length ? 'Next control' : 'Finish'}
        </button>
      )}
    </div>
  );
}
