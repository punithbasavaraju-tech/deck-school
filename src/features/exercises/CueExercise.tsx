import { useState } from 'react';
import styles from './Exercise.module.css';
import { ExerciseFrame, Goal } from './ExerciseFrame';
import type { DeckSound } from './sound/Studio';
import { useStudio } from './useStudio';

type CueEvent = 'set' | 'return' | 'preview' | 'play' | 'pause' | 'nudge' | 'exact';

const GOALS = {
  behaviour: {
    intro: 'The same CUE button does three jobs. Try each one.',
    start: 6,
    goals: [
      { say: 'The track is paused. Press CUE to put the orange marker here.', wants: 'set' },
      { say: 'Press play and listen for a moment.', wants: 'play' },
      { say: 'Now press CUE. The track jumps back to the marker and stops.', wants: 'return' },
      { say: 'Hold CUE to hear from the marker. Let go to snap back.', wants: 'preview' },
    ],
  },
  precise: {
    intro:
      'The play line is close to a kick drum, but not on it. Move to the very front of the kick.',
    start: 3.7,
    goals: [
      {
        say: 'Use the arrows until the line touches the front edge of the tall kick.',
        wants: 'exact',
      },
      { say: 'Press CUE to save it.', wants: 'set' },
      { say: 'Hold CUE to test it. The kick should sound at once.', wants: 'preview' },
      { say: 'Press play.', wants: 'play' },
      { say: 'Press CUE to come back.', wants: 'return' },
    ],
  },
} satisfies Record<
  string,
  { intro: string; start: number; goals: readonly { say: string; wants: CueEvent }[] }
>;

export function CueExercise({ task: name }: { task: keyof typeof GOALS }) {
  const task = GOALS[name];
  const [position, setPosition] = useState(0);
  const [beat, setBeat] = useState(task.start);
  const [marker, setMarker] = useState<number>();
  const [playing, setPlaying] = useState(false);
  const [previewing, setPreviewing] = useState(false);
  const studio = useStudio<DeckSound>(
    (made) => made.deck('warm'),
    (deck) => {
      if (deck.playing) setBeat(deck.beat);
    },
  );

  function did(event: CueEvent) {
    const goal: { wants: CueEvent } | undefined = task.goals[position];
    if (goal?.wants === event) setPosition(position + 1);
  }

  function cueDown() {
    studio.use((deck) => {
      if (playing) {
        deck.stop();
        setPlaying(false);
        const back = marker ?? beat;
        setMarker(back);
        setBeat(back);
        did('return');
      } else if (marker !== undefined && Math.abs(marker - beat) < 0.02) {
        deck.play(marker);
        setPreviewing(true);
      } else {
        setMarker(beat);
        did('set');
      }
    });
  }

  function cueUp() {
    if (!previewing) return;
    setPreviewing(false);
    studio.use((deck) => {
      if (playing) return;
      deck.stop();
      setBeat(marker ?? 0);
      did('preview');
    });
  }

  function pressPlay() {
    studio.use((deck) => {
      if (previewing) setPreviewing(false);
      else if (playing) deck.stop();
      else deck.play(beat);
      setPlaying(previewing || !playing);
      did(playing ? 'pause' : 'play');
    });
  }

  function move(by: number) {
    const next = Math.round((beat + by) * 100) / 100;
    setBeat(next);
    if (Math.abs(next - 4) < 0.03) did('exact');
  }

  const x = (place: number) => 200 + (place - beat) * 130;
  const first = Math.floor(beat) - 2;
  return (
    <ExerciseFrame
      intro={task.intro}
      sound={{
        ...studio,
        start: () => {
          setPlaying(false);
          setPreviewing(false);
          setMarker(undefined);
          setBeat(task.start);
          setPosition(0);
          studio.start();
        },
      }}
      success={position >= task.goals.length && 'That is how CUE works on your controller too.'}
      onAgain={() => {
        studio.use((deck) => {
          deck.stop();
        });
        setPlaying(false);
        setMarker(undefined);
        setBeat(task.start);
        setPosition(0);
      }}
    >
      <Goal position={position} goals={task.goals.map(({ say }) => say)} />
      <svg
        className={styles.waves}
        viewBox="0 0 400 110"
        role="img"
        aria-label="Close-up of the track, with the play line in the middle"
      >
        {Array.from({ length: 6 }, (_, index) => (
          <path
            key={first + index}
            className={styles.kick}
            d={`M${String(x(first + index))} 50v-38q34 26 56 38q-22 12-56 38Z`}
          />
        ))}
        {marker !== undefined && (
          <path className={styles.marker} d={`M${String(x(marker))} 90l9 16h-18Z`} />
        )}
        <path className={styles.playhead} d="M200 0V110" />
      </svg>
      {name === 'precise' && (
        <div className={styles.nudges}>
          {[-0.1, -0.02, 0.02, 0.1].map((by) => (
            <button
              key={by}
              type="button"
              disabled={!studio.running || playing}
              aria-label={`${by < 0 ? 'Back' : 'Forward'} ${Math.abs(by) > 0.05 ? 'a lot' : 'a little'}`}
              onClick={() => {
                move(by);
              }}
            >
              {by === -0.1 ? '◀◀' : by === -0.02 ? '◀' : by === 0.02 ? '▶' : '▶▶'}
            </button>
          ))}
        </div>
      )}
      <div className={styles.transport}>
        <button
          type="button"
          disabled={!studio.running}
          onPointerDown={cueDown}
          onPointerUp={cueUp}
          onPointerLeave={cueUp}
          onPointerCancel={cueUp}
          onContextMenu={(event) => {
            event.preventDefault();
          }}
          onKeyDown={(event) => {
            if (!event.repeat && (event.key === ' ' || event.key === 'Enter')) cueDown();
          }}
          onKeyUp={(event) => {
            if (event.key === ' ' || event.key === 'Enter') cueUp();
          }}
        >
          CUE
        </button>
        <button
          type="button"
          disabled={!studio.running}
          aria-label={playing ? 'Pause' : 'Play'}
          onClick={pressPlay}
        >
          ▶ ❙❙
        </button>
      </div>
    </ExerciseFrame>
  );
}
