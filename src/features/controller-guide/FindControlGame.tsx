import { CircleCheck, Search } from 'lucide-react';
import { useState } from 'react';
import { ControllerDiagram } from './ControllerDiagram';
import styles from './FindControlGame.module.css';
import { type Box, findPart, type Part } from './layout';
import { targetsFor } from './targetsFor';

const VIEWS = {
  left: { name: 'Deck A', box: { x: -10, y: -14, w: 400, h: 620 } },
  middle: { name: 'Mixer', box: { x: 370, y: -58, w: 260, h: 716 } },
  right: { name: 'Deck B', box: { x: 602, y: -14, w: 400, h: 620 } },
} satisfies Record<string, { name: string; box: Box }>;

type View = keyof typeof VIEWS;

const viewOf = (part: Part): View => (part.x < 380 ? 'left' : part.x > 620 ? 'right' : 'middle');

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
      <div className={styles.views} role="group" aria-label="Part of the controller">
        {(Object.keys(VIEWS) as View[]).map((key) => (
          <button
            key={key}
            type="button"
            aria-pressed={shownView === key}
            onClick={() => {
              setView(key);
            }}
          >
            {VIEWS[key].name}
          </button>
        ))}
      </div>
      <div className={styles.picture}>
        <ControllerDiagram
          frame={VIEWS[shownView].box}
          highlights={found || showHint ? [{ partId: target.id }] : []}
          description={`Drawing of ${VIEWS[shownView].name} on the controller. Tap a control to answer.`}
          onPick={guess}
        />
      </div>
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
