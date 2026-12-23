import { RotateCcw, RotateCw } from 'lucide-react';
import { useState } from 'react';
import styles from './Exercise.module.css';
import { ExerciseFrame } from './ExerciseFrame';
import { beatGap, guideArrows } from './judge';
import type { DeckSound } from './sound/Studio';
import { TRACK_BPM } from './sound/tracks';
import { useStudio } from './useStudio';

const BPM_A = 124;
/** Beats of matched playing that count as a success. */
const HOLD = 16;

interface Props {
  intro: string;
  /** Deck B's speed before the learner touches its fader. */
  bpmB: number;
  /** Which helpers are on the screen. */
  arrows?: boolean;
  waves?: boolean;
  numbers?: boolean;
  /** Leave the speed alone and only line up the beats. */
  nudgeOnly?: boolean;
}

export function BeatmatchExercise({
  intro,
  bpmB,
  arrows = false,
  waves = true,
  numbers = true,
  nudgeOnly = false,
}: Props) {
  const [tempo, setTempo] = useState(0);
  const [now, setNow] = useState({ a: 0, b: 0.35 });
  const [held, setHeld] = useState(0);
  const deckBpm = bpmB * (1 + tempo / 100);
  const gap = beatGap(now.a, now.b);
  const matched = Math.abs(gap) < 0.07;
  const done = held >= HOLD;

  const studio = useStudio<{ a: DeckSound; b: DeckSound }>(
    (made) => {
      const a = made.deck('drums');
      const b = made.deck('warm');
      a.setRate(BPM_A / TRACK_BPM);
      b.setRate(deckBpm / TRACK_BPM);
      const flat = { gain: 0.5, high: 0.5, mid: 0.5, low: 0.5, filter: 0.5 };
      a.setTone({ ...flat, volume: 0.6 });
      b.setTone({ ...flat, volume: 0.6 });
      a.play(0);
      b.play(0.35);
      return { a, b };
    },
    ({ a, b }) => {
      const next = { a: a.beat, b: b.beat };
      const passed = (((next.a - now.a) % 16) + 16) % 16;
      if (!done) setHeld(Math.abs(beatGap(next.a, next.b)) < 0.07 ? held + Math.min(passed, 1) : 0);
      setNow(next);
    },
  );

  function changeTempo(value: number) {
    setTempo(value);
    studio.use(({ b }) => {
      b.setRate((bpmB * (1 + value / 100)) / TRACK_BPM);
    });
  }

  /** A short bend, as when the outer ring is turned a little. */
  function nudge(direction: 1 | -1) {
    studio.use(({ b }) => {
      b.setRate((deckBpm * (1 + direction * 0.12)) / TRACK_BPM);
      setTimeout(() => {
        b.setRate((deckBpm * 1) / TRACK_BPM);
      }, 130);
    });
  }

  const guide = guideArrows(BPM_A, deckBpm, gap);
  const lit = (on: boolean) => (studio.running && on) || undefined;
  return (
    <ExerciseFrame
      intro={intro}
      sound={{
        ...studio,
        start: () => {
          setHeld(0);
          studio.start();
        },
      }}
      success={done && 'Matched. You held both tracks together for four bars.'}
      onAgain={() => {
        setHeld(0);
        changeTempo(nudgeOnly ? 0 : tempo > 0 ? -4 : 4);
      }}
    >
      {waves && (
        <svg
          className={styles.waves}
          viewBox="0 0 400 110"
          role="img"
          aria-label="The beats of both decks"
        >
          <Beats beat={now.a} y={28} name="A" />
          <Beats beat={now.b} y={82} name="B" />
          <path className={styles.playhead} d="M200 0V110" />
        </svg>
      )}
      <div className={styles.matchDeck}>
        {!nudgeOnly && (
          <label className={styles.tempo}>
            <span>Slower</span>
            <input
              type="range"
              className={styles.vertical}
              min={-8}
              max={8}
              step={0.05}
              value={tempo}
              onChange={(event) => {
                changeTempo(Number(event.target.value));
              }}
            />
            <span>Faster</span>
            <strong>Tempo fader, Deck B</strong>
          </label>
        )}
        {arrows && !nudgeOnly && (
          <div className={styles.arrows} aria-hidden="true">
            <span data-on={lit(guide.tempoUp)}>▲</span>
            <span data-on={lit(guide.tempoDown)}>▼</span>
          </div>
        )}
        <div className={styles.jog}>
          {numbers && (
            <p className={styles.numbers}>
              A <strong>{BPM_A.toFixed(1)}</strong> B <strong>{deckBpm.toFixed(1)}</strong>
            </p>
          )}
          <div className={styles.nudges}>
            <button
              type="button"
              onClick={() => {
                nudge(-1);
              }}
            >
              <RotateCcw aria-hidden="true" size={30} />
              Slow it a little
            </button>
            <button
              type="button"
              onClick={() => {
                nudge(1);
              }}
            >
              <RotateCw aria-hidden="true" size={30} />
              Speed it a little
            </button>
          </div>
          {arrows && (
            <div className={styles.arrows} aria-hidden="true">
              <span data-on={lit(guide.alignLeft)}>◀</span>
              <span data-on={lit(guide.alignRight)}>▶</span>
            </div>
          )}
          <strong>Outer ring, Deck B</strong>
        </div>
      </div>
      {studio.running && !done && (
        <div className={styles.hold}>
          <progress max={HOLD} value={held} aria-label="Time held together" />
          <span>
            {matched
              ? 'Together. Hold it.'
              : arrows || waves
                ? gap < 0
                  ? 'Deck B is late.'
                  : 'Deck B is early.'
                : 'Not together yet. Listen for the double hit.'}
          </span>
        </div>
      )}
    </ExerciseFrame>
  );
}

function Beats({ beat, y, name }: { beat: number; y: number; name: string }) {
  const first = Math.ceil(beat - 3.4);
  return (
    <>
      {Array.from({ length: 7 }, (_, index) => {
        const number = first + index;
        const one = ((number % 4) + 4) % 4 === 0;
        return (
          <rect
            key={number}
            className={one ? styles.waveOne : styles.waveBeat}
            x={200 + (number - beat) * 58}
            y={y - (one ? 24 : 17)}
            width={10}
            height={one ? 48 : 34}
            rx={3}
          />
        );
      })}
      <text className={styles.waveName} x={8} y={y + 6}>
        {name}
      </text>
    </>
  );
}
