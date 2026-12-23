import { useId, useState } from 'react';
import { Link } from 'react-router';
import { ControllerDiagram, type Highlight } from '../controller-guide/ControllerDiagram';
import { bpmOf, nameOf } from './library';
import { loadPair, type Pair, savePair, tempoAdvice, usablePair } from './pair';
import styles from './PairPlanner.module.css';
import type { Slot } from './types';

const DECKS = ['Deck A', 'Deck B'] as const;

/** Picks two tracks for the next mix and shows what to do with them on the controller. */
export function PairPlanner({ slots }: { slots: readonly Slot[] }) {
  const id = useId();
  const [wanted, setWanted] = useState(loadPair);
  const pair = usablePair(slots, wanted);
  if (!pair) return <p>Add at least two tracks to plan a mix.</p>;

  const [a, b] = pair.map((index) => slots[index]);
  const names = [nameOf(a) ?? '', nameOf(b) ?? ''] as const;
  const advice = tempoAdvice(a, b);
  const highlights: Highlight[] =
    advice.kind === 'move'
      ? [{ partId: 'B.tempo', motion: advice.direction }]
      : [{ partId: 'A.load' }, { partId: 'B.load' }];

  function choose(deck: 0 | 1, index: number) {
    if (!pair) return;
    const [oldA, oldB] = pair;
    // Choosing the other deck's track swaps the two.
    const next: Pair =
      deck === 0 ? [index, index === oldB ? oldA : oldB] : [index === oldA ? oldB : oldA, index];
    setWanted(next);
    savePair(next);
  }

  return (
    <div className={styles.planner}>
      <div className={styles.choices}>
        {([0, 1] as const).map((deck) => (
          <div key={deck}>
            <label htmlFor={`${id}-${String(deck)}`}>{DECKS[deck]}</label>
            <select
              id={`${id}-${String(deck)}`}
              value={pair[deck]}
              onChange={(event) => {
                choose(deck, Number(event.target.value));
              }}
            >
              {slots.map(
                (slot, index) =>
                  slot.kind !== 'empty' && (
                    <option key={index} value={index}>
                      {nameOf(slot)}
                    </option>
                  ),
              )}
            </select>
          </div>
        ))}
      </div>
      <ol className={styles.steps} aria-live="polite">
        <li>
          In DJUCED, load <strong>{names[0]}</strong> on Deck A and <strong>{names[1]}</strong> on
          Deck B.
        </li>
        <li>
          {advice.kind === 'unknown' &&
            `Add the BPM of ${advice.missing.join(' and ')} above. Then you see how far to move the tempo fader.`}
          {advice.kind === 'same' &&
            'Both tracks have the same BPM. Leave the tempo faders in the middle.'}
          {advice.kind === 'move' && (
            <>
              Move the tempo fader on Deck B <strong>{advice.direction}</strong> until it shows{' '}
              <strong>{bpmOf(a)} BPM</strong>. That is {advice.percent}%{' '}
              {advice.direction === 'up' ? 'slower' : 'faster'}.
              {advice.wide && ' This is a big change. Tracks closer in BPM are easier to mix.'}
            </>
          )}
        </li>
        <li>
          Line up the beats and mix. <Link to="/lesson/lesson-9-3">See how in lesson 9.3</Link>
        </li>
      </ol>
      <div className={styles.picture}>
        <ControllerDiagram
          highlights={highlights}
          description={
            advice.kind === 'move'
              ? `Drawing of the tempo fader on Deck B, with an arrow that points ${advice.direction}.`
              : 'Drawing of the controller with both LOAD buttons lit.'
          }
        />
      </div>
    </div>
  );
}
