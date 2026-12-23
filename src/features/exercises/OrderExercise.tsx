import { useState } from 'react';
import styles from './Exercise.module.css';
import { ExerciseFrame } from './ExerciseFrame';
import { shuffled } from './shuffled';

interface Props {
  intro: string;
  /** In the right order. */
  items: readonly string[];
  /** Energy from 1 to 5, drawn as a bar beside each item. */
  levels?: readonly number[];
  success: string;
}

/** Tap the items in the right order. */
export function OrderExercise({ intro, items, levels, success }: Props) {
  const [placed, setPlaced] = useState(0);
  const [wrong, setWrong] = useState<string>();
  const done = placed === items.length;
  return (
    <ExerciseFrame
      intro={intro}
      success={done && success}
      onAgain={() => {
        setPlaced(0);
      }}
    >
      <div className={styles.order}>
        {shuffled(items).map((item) => {
          const index = items.indexOf(item);
          const chosen = index < placed;
          return (
            <button
              key={item}
              type="button"
              disabled={chosen}
              data-chosen={chosen || undefined}
              data-wrong={wrong === item || undefined}
              onClick={() => {
                if (index === placed) {
                  setPlaced(placed + 1);
                  setWrong(undefined);
                } else {
                  setWrong(item);
                }
              }}
            >
              <span className={styles.place}>{chosen ? index + 1 : '?'}</span>
              <span>{item}</span>
              {levels && (
                <span
                  className={styles.energy}
                  aria-label={`Energy ${String(levels[index])} of 5`}
                  role="img"
                >
                  {[1, 2, 3, 4, 5].map((step) => (
                    <i key={step} data-on={step <= (levels[index] ?? 0) || undefined} />
                  ))}
                </span>
              )}
            </button>
          );
        })}
      </div>
      <p role="status">{wrong && `Not yet. What comes ${placed === 0 ? 'first' : 'next'}?`}</p>
    </ExerciseFrame>
  );
}
