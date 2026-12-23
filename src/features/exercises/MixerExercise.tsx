import { useState } from 'react';
import styles from './Exercise.module.css';
import { BeatLights, ExerciseFrame, Goal } from './ExerciseFrame';
import {
  type Channel,
  deckLevel,
  type Knob,
  MIXER_TASKS,
  mixerStart,
  type MixerState,
  type MixerTask,
  type MixerTaskName,
  type PhoneSource,
} from './mixer';
import { type DeckSound, peakOf } from './sound/Studio';
import { useStudio } from './useStudio';

const KNOBS: readonly (readonly [Knob, string])[] = [
  ['gain', 'GAIN'],
  ['high', 'HIGH'],
  ['mid', 'MID'],
  ['low', 'LOW'],
  ['filter', 'FILTER'],
];

interface Rig {
  A: DeckSound;
  B: DeckSound;
}

function applyTo(rig: Rig, state: MixerState) {
  rig.A.setTone({ ...state.A, volume: deckLevel(state, 'A') });
  rig.B.setTone({ ...state.B, volume: deckLevel(state, 'B') });
}

export function MixerExercise({ task: name }: { task: MixerTaskName }) {
  const task: MixerTask = MIXER_TASKS[name];
  const [state, setState] = useState(() => mixerStart(task));
  const [position, setPosition] = useState(0);
  const [now, setNow] = useState({ beat: 0, A: 0, B: 0, master: 0 });
  const shows = (control: MixerTask['show'][number]) => task.show.includes(control);
  const channels: Channel[] = ['A', 'B'];

  const studio = useStudio<Rig>(
    (made) => {
      const rig = { A: made.deck('warm'), B: made.deck('bright') };
      applyTo(rig, state);
      rig.A.play(0);
      rig.B.play(0);
      return rig;
    },
    (rig, made) => {
      const fall = (before: number, reading: number) => Math.max(reading, before * 0.93);
      setNow({
        beat: rig.A.beat - made.delay * 2,
        A: fall(now.A, peakOf(rig.A.meter)),
        B: fall(now.B, peakOf(rig.B.meter)),
        master: fall(now.master, peakOf(made.meter)),
      });
    },
  );

  function change(next: MixerState) {
    setState(next);
    studio.use((rig) => {
      applyTo(rig, next);
    });
    let reached = position;
    if (studio.running && task.goals[reached]?.done(next)) reached += 1;
    setPosition(reached);
  }

  const setTone = (channel: Channel, key: Knob | 'volume', value: number) => {
    change({ ...state, [channel]: { ...state[channel], [key]: value } });
  };

  function reset() {
    const start = mixerStart(task);
    setState(start);
    setPosition(0);
    studio.use((rig) => {
      applyTo(rig, start);
    });
  }

  const room = channels.filter((channel) => deckLevel(state, channel) > 0.05);
  const sources: readonly (readonly [PhoneSource, string])[] = [
    ['A', 'Deck A'],
    ['master', 'MASTER'],
    ['B', 'Deck B'],
  ];
  const heard = sources.filter(([source]) => state.phones[source]).map(([, label]) => label);
  const done = position >= task.goals.length;

  return (
    <ExerciseFrame
      intro={task.intro}
      sound={studio}
      success={done && 'You did the whole move. Now try it on your controller.'}
      onAgain={reset}
    >
      <Goal position={position} goals={task.goals.map(({ say }) => say)} />
      {studio.running && (
        <BeatLights
          beat={now.beat}
          label={`Bar ${String((Math.floor(now.beat / 4) % 8) + 1)} of 8`}
        />
      )}
      <div className={styles.mixer}>
        {channels.map((channel) => (
          <fieldset key={channel} className={styles.channel}>
            <legend>Deck {channel}</legend>
            {KNOBS.filter(([knob]) => shows(knob)).map(([knob, label]) => (
              <Dial
                key={knob}
                label={label}
                name={`${label} on Deck ${channel}`}
                value={state[channel][knob]}
                onChange={(value) => {
                  setTone(channel, knob, value);
                }}
              />
            ))}
            {shows('volume') && (
              <label className={styles.fader}>
                <input
                  type="range"
                  className={styles.vertical}
                  data-up
                  min={0}
                  max={1}
                  step={0.01}
                  value={state[channel].volume}
                  onChange={(event) => {
                    setTone(channel, 'volume', Number(event.target.value));
                  }}
                />
                <span>
                  Channel fader<span className="visuallyHidden"> on Deck {channel}</span>
                </span>
              </label>
            )}
          </fieldset>
        ))}
        {shows('meters') && (
          <div className={styles.meters} aria-hidden="true">
            <Meter label="A" level={now.A * deckLevel(state, 'A') * 1.1} />
            <Meter label="Master" level={now.master} />
            <Meter label="B" level={now.B * deckLevel(state, 'B') * 1.1} />
          </div>
        )}
      </div>
      {shows('phones') && (
        <>
          <div className={styles.phones} role="group" aria-label="Headphone buttons">
            {sources.map(([source, label]) => (
              <button
                key={source}
                type="button"
                aria-pressed={state.phones[source]}
                onClick={() => {
                  change({
                    ...state,
                    phones: { ...state.phones, [source]: !state.phones[source] },
                  });
                }}
              >
                🎧 {label}
              </button>
            ))}
          </div>
          <p className={styles.heard}>
            <span>
              Speakers:{' '}
              <strong>{room.map((channel) => `Deck ${channel}`).join(' and ') || 'silence'}</strong>
            </span>
            <span>
              Your headphones: <strong>{heard.join(' and ') || 'silence'}</strong>
            </span>
          </p>
          <small>
            You hear the speakers here. The second line shows what headphones would play.
          </small>
        </>
      )}
      {shows('crossfader') && (
        <label className={styles.crossfader}>
          <span aria-hidden="true">A</span>
          <input
            type="range"
            min={0}
            max={1}
            step={0.01}
            value={state.crossfader}
            aria-label="Crossfader"
            onChange={(event) => {
              change({ ...state, crossfader: Number(event.target.value) });
            }}
          />
          <span aria-hidden="true">B</span>
        </label>
      )}
    </ExerciseFrame>
  );
}

interface DialProps {
  label: string;
  name: string;
  value: number;
  onChange: (value: number) => void;
}

/** A knob drawn like the real one. Slide sideways on it, or use the arrow keys. */
export function Dial({ label, name, value, onChange }: DialProps) {
  return (
    <label className={styles.dial}>
      <svg viewBox="-32 -32 64 64" aria-hidden="true">
        <path className={styles.dialTrack} d="M-17 21A27 27 0 1 1 17 21" />
        <circle r={19} />
        <path
          className={styles.dialPointer}
          d="M0-6V-17"
          transform={`rotate(${String((value - 0.5) * 280)})`}
        />
      </svg>
      <input
        type="range"
        min={0}
        max={1}
        step={0.01}
        value={value}
        aria-label={name}
        onChange={(event) => {
          const next = Number(event.target.value);
          onChange(Math.abs(next - 0.5) < 0.04 ? 0.5 : next);
        }}
      />
      <span aria-hidden="true">{label}</span>
    </label>
  );
}

function Meter({ label, level }: { label: string; level: number }) {
  const red = level >= 1;
  return (
    <div className={styles.meter}>
      <div data-red={red || undefined}>
        <span style={{ height: `${String(Math.min(100, level * 88))}%` }} />
      </div>
      {label}
      {red && ' RED'}
    </div>
  );
}
