import { useState } from 'react';
import styles from './Exercise.module.css';
import { ExerciseFrame } from './ExerciseFrame';

export interface Prompt {
  ask: string;
  /** Position of the right option. */
  answer: number;
  why: string;
}

interface Props {
  intro: string;
  options: readonly string[];
  /** Loudness of each option from 1 to 10, to draw them as the parts of a track. */
  shape?: readonly number[];
  prompts: readonly Prompt[];
}

/** One question at a time about the same options, or about the parts of a drawn track. */
export function ChooseExercise({ intro, options, shape, prompts }: Props) {
  const [position, setPosition] = useState(0);
  const [picked, setPicked] = useState<number>();
  const prompt = prompts[position];
  const right = prompt !== undefined && picked === prompt.answer;
  return (
    <ExerciseFrame
      intro={intro}
      success={!prompt && `All ${String(prompts.length)} right.`}
      onAgain={() => {
        setPosition(0);
      }}
    >
      {prompt && (
        <>
          <p className={styles.goal} aria-live="polite">
            <small>
              {position + 1} of {prompts.length}
            </small>
            {prompt.ask}
          </p>
          <div className={shape ? styles.track : styles.options}>
            {options.map((option, index) => (
              <button
                key={option}
                type="button"
                data-right={(right && picked === index) || undefined}
                data-wrong={(!right && picked === index) || undefined}
                onClick={() => {
                  if (!right) setPicked(index);
                }}
              >
                {shape && (
                  <span
                    className={styles.block}
                    style={{ height: `${String((shape[index] ?? 1) * 10)}%` }}
                    aria-hidden="true"
                  />
                )}
                <span>{option}</span>
              </button>
            ))}
          </div>
          <p role="status">
            {picked !== undefined && (right ? prompt.why : 'Not that one. Have another look.')}
          </p>
          {right && (
            <button
              type="button"
              className="button"
              onClick={() => {
                setPosition(position + 1);
                setPicked(undefined);
              }}
            >
              {position + 1 < prompts.length ? 'Next' : 'Finish'}
            </button>
          )}
        </>
      )}
    </ExerciseFrame>
  );
}
