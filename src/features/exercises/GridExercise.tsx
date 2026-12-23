import { useState } from 'react';
import styles from './Exercise.module.css';
import { ExerciseFrame } from './ExerciseFrame';

/** Lines up a shifted beatgrid with the kick drums. It needs no sound. */
export function GridExercise() {
  const [shift, setShift] = useState(38);
  const matched = Math.abs(shift) <= 2;
  return (
    <ExerciseFrame
      intro="The orange grid lines are off. Slide them until each one sits at the front edge of a kick."
      success={matched && 'Every line meets a kick. This is what a good beatgrid looks like.'}
      onAgain={() => {
        setShift(-31);
      }}
    >
      <svg
        className={styles.waves}
        viewBox="0 0 400 110"
        role="img"
        aria-label="Four kick drums with a movable grid over them"
      >
        {[0, 1, 2, 3].map((index) => (
          <path
            key={index}
            className={styles.kick}
            d={`M${String(40 + index * 95)} 55v-42q30 28 50 42q-20 14-50 42Z`}
          />
        ))}
        {[-1, 0, 1, 2, 3, 4].map((index) => (
          <path
            key={index}
            className={styles.gridLine}
            data-matched={matched || undefined}
            d={`M${String(40 + index * 95 + shift)} 2V108`}
          />
        ))}
      </svg>
      <label className={styles.crossfader}>
        <span aria-hidden="true">◀</span>
        <input
          type="range"
          min={-45}
          max={45}
          value={shift}
          aria-label="Move the grid"
          onChange={(event) => {
            setShift(Number(event.target.value));
          }}
        />
        <span aria-hidden="true">▶</span>
      </label>
    </ExerciseFrame>
  );
}
