import { CircleCheck, Play, Square, Volume2 } from 'lucide-react';
import type { ReactNode } from 'react';
import styles from './Exercise.module.css';

interface SoundControls {
  running: boolean;
  available: boolean;
  start: () => void;
  stop: () => void;
}

interface Props {
  intro: string;
  sound?: SoundControls;
  /** Shown once the learner has done it. */
  success?: string | false | undefined;
  onAgain?: () => void;
  children: ReactNode;
}

/** The box around every on-screen exercise: what to do, the sound switch and the result. */
export function ExerciseFrame({ intro, sound, success, onAgain, children }: Props) {
  return (
    <div className={styles.exercise}>
      <p className={styles.intro}>{intro}</p>
      {sound && !sound.available && (
        <p>This browser cannot play the practice sounds. Try the steps on your controller below.</p>
      )}
      {sound?.available && (
        <div className={styles.sound}>
          <button
            type="button"
            className={sound.running ? 'button buttonQuiet' : 'button'}
            onClick={sound.running ? sound.stop : sound.start}
          >
            {sound.running ? (
              <Square aria-hidden="true" size={18} />
            ) : (
              <Play aria-hidden="true" size={18} />
            )}
            {sound.running ? 'Stop the music' : 'Start the music'}
          </button>
          {!sound.running && (
            <small>
              <Volume2 aria-hidden="true" size={16} /> Start with your volume low. Wireless
              headphones add a delay, so use the speaker or a cable for timing.
            </small>
          )}
        </div>
      )}
      {children}
      <div role="status">
        {success && (
          <p className={styles.success}>
            <CircleCheck aria-hidden="true" size={24} />
            {success}
          </p>
        )}
      </div>
      {success && onAgain && (
        <button type="button" className="button buttonQuiet" onClick={onAgain}>
          Try it again
        </button>
      )}
    </div>
  );
}

/** One instruction at a time, so that the learner can follow along. */
export function Goal({ position, goals }: { position: number; goals: readonly string[] }) {
  const goal = goals[position];
  if (goal === undefined) return null;
  return (
    <p className={styles.goal} aria-live="polite">
      <small>
        {position + 1} of {goals.length}
      </small>
      {goal}
    </p>
  );
}

export function BeatLights({ beat, label }: { beat: number | undefined; label?: string }) {
  const now = beat === undefined ? -1 : Math.floor(beat) % 4;
  return (
    <div className={styles.lights} aria-hidden="true">
      {[0, 1, 2, 3].map((index) => (
        <span key={index} data-on={index === now || undefined}>
          {index + 1}
        </span>
      ))}
      {label && <small>{label}</small>}
    </div>
  );
}
