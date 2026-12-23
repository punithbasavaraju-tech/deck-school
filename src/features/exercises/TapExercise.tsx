import { useState } from 'react';
import styles from './Exercise.module.css';
import { BeatLights, ExerciseFrame } from './ExerciseFrame';
import { bpmFromTaps, judgeTap, type TapGoal } from './judge';
import type { DeckSound } from './sound/Studio';
import { clap, TRACK_BPM } from './sound/tracks';
import { useStudio } from './useStudio';

const SETTINGS: Record<TapGoal, { every: number; needed: number; button: string; reach: number }> =
  {
    beat: { every: 1, needed: 8, button: 'Tap', reach: 0.24 },
    one: { every: 4, needed: 4, button: 'One!', reach: 0.35 },
    phrase: { every: 16, needed: 3, button: 'New phrase!', reach: 1 },
    bpm: { every: 1, needed: 16, button: 'Tap', reach: 0.5 },
    scratch: { every: 1, needed: 12, button: 'Forward', reach: 0.24 },
  };

interface Props {
  intro: string;
  goal: TapGoal;
  /** Real speed of the track, for guessing its BPM. */
  bpm?: number;
}

export function TapExercise({ intro, goal, bpm = TRACK_BPM }: Props) {
  const { every, needed, button, reach } = SETTINGS[goal];
  const [hits, setHits] = useState(0);
  const [offset, setOffset] = useState<number>();
  const [taps, setTaps] = useState<readonly number[]>([]);
  const [lights, setLights] = useState(goal !== 'bpm' && goal !== 'phrase');
  const [beat, setBeat] = useState(0);
  const studio = useStudio<DeckSound>(
    (made) => {
      const deck = made.deck(goal === 'phrase' ? 'phrases' : goal === 'scratch' ? 'drums' : 'warm');
      deck.setRate(bpm / TRACK_BPM);
      deck.play(0);
      return deck;
    },
    (deck, made) => {
      setBeat(deck.beat - made.delay * (bpm / 60));
    },
  );

  function reset() {
    setHits(0);
    setOffset(undefined);
    setTaps([]);
  }

  function tap() {
    studio.use((deck, made) => {
      const position = deck.beat - made.delay * (bpm / 60);
      const result = judgeTap(position, every);
      const good = Math.abs(result) <= reach;
      setOffset(result);
      if (goal === 'bpm') {
        const next = [...taps, made.context.currentTime].slice(-needed);
        setTaps(next);
        setHits(next.length);
      } else {
        setHits(good ? hits + 1 : goal === 'phrase' ? hits : Math.max(0, hits - 1));
      }
      if (goal === 'scratch') {
        made.play('scratch', scratchSound, { backwards: hits % 2 === 1, level: 0.8 });
      }
    });
  }

  const done = hits >= needed;
  const guess = goal === 'bpm' && taps.length > 3 ? Math.round(bpmFromTaps(taps)) : undefined;
  const direction = goal === 'scratch' && hits % 2 === 1 ? 'Back' : button;
  return (
    <ExerciseFrame
      intro={intro}
      sound={{
        ...studio,
        start: () => {
          reset();
          studio.start();
        },
      }}
      success={
        done &&
        (goal === 'bpm'
          ? `You tapped ${String(guess)} BPM. The track is ${String(bpm)} BPM.`
          : 'You are locked in. That is the feeling to keep.')
      }
      onAgain={reset}
    >
      {studio.running && !done && (
        <>
          {lights && (
            <BeatLights
              beat={beat}
              label={goal === 'phrase' ? `Bar ${String((Math.floor(beat / 4) % 4) + 1)} of 4` : ''}
            />
          )}
          <button
            type="button"
            className={styles.tap}
            onPointerDown={tap}
            onClick={ignorePointer(tap)}
          >
            {direction}
          </button>
          <Timing offset={goal === 'bpm' ? undefined : offset} reach={reach} />
          <p aria-live="polite">
            {goal === 'bpm'
              ? guess === undefined
                ? 'Keep tapping on every kick drum.'
                : `About ${String(guess)} BPM so far.`
              : `${String(hits)} of ${String(needed)} in time`}
          </p>
          {goal !== 'bpm' && (
            <button
              type="button"
              className="button buttonQuiet"
              aria-pressed={lights}
              onClick={() => {
                setLights(!lights);
              }}
            >
              {lights ? 'Hide the lights' : 'Show the lights'}
            </button>
          )}
        </>
      )}
    </ExerciseFrame>
  );
}

/** A fingertip is judged when it lands. A keyboard press arrives as a click with no pointer. */
const ignorePointer = (action: () => void) => (event: { detail: number }) => {
  if (event.detail === 0) action();
};

const scratchSound = () => {
  const samples = new Float32Array(3300);
  clap().forEach((value, index) => {
    if (index < samples.length) samples[index] = value * 0.3;
  });
  let phase = 0;
  return samples.map((value, index) => {
    phase += (200 + 1500 * (index / 3300) ** 2) / 22050;
    return (value + ((phase % 1) - 0.5) * 0.9) * Math.sin((Math.PI * index) / 3300);
  });
};

function Timing({ offset, reach }: { offset: number | undefined; reach: number }) {
  const early = offset !== undefined && offset < 0;
  const place = Math.max(-1, Math.min(1, (offset ?? 0) / (reach * 2)));
  return (
    <div className={styles.timing}>
      <div className={styles.timingBar} aria-hidden="true">
        <span className={styles.timingGood} />
        {offset !== undefined && (
          <span className={styles.timingMark} style={{ left: `${String(50 + place * 48)}%` }} />
        )}
      </div>
      <div className={styles.timingWords}>
        <span>Early</span>
        <strong>
          {offset === undefined
            ? 'Tap to begin'
            : Math.abs(offset) <= reach
              ? 'On time'
              : early
                ? 'Too early'
                : 'Too late'}
        </strong>
        <span>Late</span>
      </div>
    </div>
  );
}
