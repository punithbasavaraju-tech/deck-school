import { useState } from 'react';
import styles from './Exercise.module.css';
import { BeatLights, ExerciseFrame, Goal } from './ExerciseFrame';
import { Dial } from './MixerExercise';
import { type EffectName, FX_TASKS, type FxGoal, type FxState, type FxTaskName } from './fxTasks';
import { echo, flanger, gate, reverb } from './sound/effects';
import type { Studio } from './sound/Studio';
import { useStudio } from './useStudio';

const EFFECTS: Record<EffectName, typeof echo> = {
  Echo: echo,
  Reverb: reverb,
  Flanger: flanger,
  Gate: gate,
};
const NAMES = Object.keys(EFFECTS) as EffectName[];

function buildRig(studio: Studio) {
  const deck = studio.deck('warm');
  const { context } = studio;
  const dry = context.createGain();
  deck.insert(dry);
  dry.connect(studio.bus);
  const wets = Object.fromEntries(
    NAMES.map((name) => {
      const wet = context.createGain();
      wet.gain.value = 0;
      EFFECTS[name](context, deck.output, wet);
      wet.connect(studio.bus);
      return [name, wet];
    }),
  ) as Record<EffectName, GainNode>;
  deck.play(0);
  return { deck, dry, wets };
}

type Rig = ReturnType<typeof buildRig>;

function applyTo(rig: Rig, state: FxState, time: number) {
  const wet = state.on ? state.wet : 0;
  rig.dry.gain.setTargetAtTime(Math.min(1, 2 * (1 - wet)), time, 0.02);
  for (const name of NAMES) {
    const level = name === state.effect ? Math.min(1, 2 * wet) : 0;
    rig.wets[name].gain.setTargetAtTime(level, time, 0.02);
  }
}

export function FxExercise({ task: name }: { task: FxTaskName }) {
  const task: { intro: string; wet: number; goals: readonly FxGoal[] } = FX_TASKS[name];
  const start: FxState = {
    effect: name === 'moment' ? 'Flanger' : 'Gate',
    on: false,
    wet: task.wet,
  };
  const [state, setState] = useState(start);
  const [position, setPosition] = useState(0);
  const [beat, setBeat] = useState(0);
  const studio = useStudio<Rig>(
    (made) => {
      const rig = buildRig(made);
      applyTo(rig, state, made.context.currentTime);
      return rig;
    },
    ({ deck }) => {
      setBeat(deck.beat);
    },
  );

  const bar = (Math.floor(beat / 4) % 8) + 1;

  function change(next: FxState) {
    setState(next);
    studio.use((rig, made) => {
      applyTo(rig, next, made.context.currentTime);
    });
    if (studio.running && task.goals[position]?.done(next, bar)) setPosition(position + 1);
  }

  return (
    <ExerciseFrame
      intro={task.intro}
      sound={studio}
      success={position >= task.goals.length && 'Good. You were in control of it the whole time.'}
      onAgain={() => {
        setPosition(0);
        setState(start);
        studio.use((rig, made) => {
          applyTo(rig, start, made.context.currentTime);
        });
      }}
    >
      <Goal position={position} goals={task.goals.map(({ say }) => say)} />
      {studio.running && <BeatLights beat={beat} label={`Bar ${String(bar)} of 8`} />}
      <div className={styles.phones} role="group" aria-label="Effect">
        {NAMES.map((effect) => (
          <button
            key={effect}
            type="button"
            aria-pressed={state.effect === effect}
            onClick={() => {
              change({ ...state, effect });
            }}
          >
            {effect}
          </button>
        ))}
      </div>
      <div className={styles.fx}>
        <button
          type="button"
          className={styles.fxOn}
          aria-pressed={state.on}
          onClick={() => {
            change({ ...state, on: !state.on });
          }}
        >
          FX ON
        </button>
        <Dial
          label={name === 'amount' ? 'AMOUNT' : 'DRY / WET'}
          name={name === 'amount' ? 'Amount' : 'Dry/Wet'}
          value={state.wet}
          onChange={(wet) => {
            change({ ...state, wet });
          }}
        />
      </div>
    </ExerciseFrame>
  );
}
