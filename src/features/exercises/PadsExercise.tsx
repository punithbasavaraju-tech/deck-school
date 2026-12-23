import { useState } from 'react';
import styles from './Exercise.module.css';
import { BeatLights, ExerciseFrame, Goal } from './ExerciseFrame';
import { echo, gate, reverb } from './sound/effects';
import type { DeckSound, Studio } from './sound/Studio';
import { clap, hat, kick, lead } from './sound/tracks';
import { PAD_MODES, type PadMode, type PadModeName, padsWithHotCues } from './pads';
import { useStudio } from './useStudio';

interface Rig {
  deck: DeckSound;
  effects: GainNode[];
}

const SAMPLES = [
  kick,
  clap,
  hat,
  () => lead(3),
  () => lead(7),
  () => lead(10),
  () => lead(15),
  () => lead(-9),
];

function buildRig(studio: Studio): Rig {
  const deck = studio.deck('phrases');
  const effects = [echo, reverb, gate].map((make) => {
    const wet = studio.context.createGain();
    wet.gain.value = 0;
    make(studio.context, deck.output, wet);
    wet.connect(studio.bus);
    return wet;
  });
  deck.play(0);
  return { deck, effects };
}

export function PadsExercise({ mode: name }: { mode: PadModeName }) {
  const mode: PadMode = PAD_MODES[name];
  const [position, setPosition] = useState(0);
  const [cues, setCues] = useState(mode.cues);
  const [shift, setShift] = useState(false);
  const [held, setHeld] = useState<{ pad: number; beat: number; since: number }>();
  const [active, setActive] = useState<readonly number[]>([]);
  const [beat, setBeat] = useState(0);
  const studio = useStudio<Rig>(buildRig, ({ deck }) => {
    setBeat(deck.beat);
  });

  function advance(pad: number, action: 'press' | 'delete') {
    const wanted = mode.goals[position];
    if (wanted?.pads.includes(pad) && (wanted.action ?? 'press') === action)
      setPosition(position + 1);
  }

  function press(pad: number) {
    studio.use(({ deck, effects }, made) => {
      switch (name) {
        case 'hotCue':
        case 'empty': {
          const cue = cues[pad];
          if (shift) {
            setCues(cues.map((value, index) => (index === pad ? undefined : value)));
            setShift(false);
            if (cue !== undefined) advance(pad, 'delete');
            return;
          }
          if (cue === undefined) {
            const place = Math.round(deck.beat) % 128;
            setCues(padsWithHotCues(cues, pad, place));
          } else {
            deck.play(cue);
          }
          break;
        }
        case 'loopRoll':
        case 'slicer':
        case 'slicerLoop': {
          const bar = Math.floor(deck.beat / 4) * 4;
          const loop =
            name === 'loopRoll'
              ? { start: Math.floor(deck.beat * 4) / 4, length: 2 ** (pad - 4) }
              : { start: (name === 'slicerLoop' ? 48 : bar) + pad / 2, length: 0.5 };
          setHeld({ pad, beat: deck.beat, since: made.context.currentTime });
          deck.play(loop.start, loop);
          break;
        }
        case 'sampler':
          made.play(`sample ${String(pad)}`, SAMPLES[pad] ?? clap, { level: 0.7 });
          break;
        case 'toneplay':
          made.play('tone', () => lead(0), {
            level: 1,
            rate: 2 ** ((pad < 4 ? pad : 3 - pad) / 12),
          });
          break;
        case 'padFx': {
          if (pad > 2) return;
          const on = !active.includes(pad);
          setActive(on ? [...active, pad] : active.filter((value) => value !== pad));
          effects[pad]?.gain.setTargetAtTime(on ? 0.8 : 0, made.context.currentTime, 0.02);
          break;
        }
        case 'beatJump': {
          const size = 2 ** Math.floor(pad / 2);
          deck.play((deck.beat + (pad % 2 === 0 ? -size : size) + 128) % 128);
          break;
        }
      }
      advance(pad, 'press');
    });
  }

  function release() {
    if (!held) return;
    studio.use(({ deck }, made) => {
      const missed = (made.context.currentTime - held.since) * 2;
      if (name === 'slicerLoop')
        deck.play(48 + ((held.beat + missed) % 4), { start: 48, length: 4 });
      else deck.play((held.beat + missed) % 128);
    });
    setHeld(undefined);
  }

  const done = position >= mode.goals.length;
  const holding = name === 'loopRoll' || name === 'slicer' || name === 'slicerLoop';
  return (
    <ExerciseFrame
      intro={mode.intro}
      sound={{
        ...studio,
        start: () => {
          setActive([]);
          setHeld(undefined);
          studio.start();
        },
      }}
      success={done && 'You know this pad mode. Try the same presses on your controller.'}
      onAgain={() => {
        setPosition(0);
        setCues(mode.cues);
      }}
    >
      <Goal position={position} goals={mode.goals.map(({ say }) => say)} />
      {studio.running && (
        <BeatLights beat={beat} label={`Bar ${String(Math.floor(beat / 4) + 1)} of 32`} />
      )}
      <div className={styles.padModes} aria-hidden="true">
        {['HOT CUE', 'LOOP', 'SLICER', 'SAMPLER'].map((label, index) => (
          <span
            key={label}
            data-on={index === mode.button || undefined}
            data-flash={(index === mode.button && mode.shifted) || undefined}
          >
            {label}
          </span>
        ))}
      </div>
      <div className={styles.pads}>
        {mode.labels.map((label, pad) => {
          const cue = cues[pad];
          const saved = name === 'hotCue' || name === 'empty';
          return (
            <button
              key={label + String(pad)}
              type="button"
              disabled={!studio.running}
              data-on={
                active.includes(pad) ||
                held?.pad === pad ||
                (saved && cue !== undefined) ||
                undefined
              }
              data-next={mode.goals[position]?.pads[0] === pad || undefined}
              onPointerDown={() => {
                press(pad);
              }}
              onPointerUp={holding ? release : undefined}
              onPointerLeave={holding ? release : undefined}
              onPointerCancel={holding ? release : undefined}
              onContextMenu={(event) => {
                event.preventDefault();
              }}
              onKeyDown={(event) => {
                if (!event.repeat && (event.key === ' ' || event.key === 'Enter')) press(pad);
              }}
              onKeyUp={(event) => {
                if (holding && (event.key === ' ' || event.key === 'Enter')) release();
              }}
            >
              <strong>{pad + 1}</strong>
              <span>
                {saved
                  ? cue === undefined
                    ? 'empty'
                    : `bar ${String(Math.floor(cue / 4) + 1)}`
                  : label}
              </span>
            </button>
          );
        })}
      </div>
      {name === 'empty' && (
        <button
          type="button"
          className="button buttonQuiet"
          aria-pressed={shift}
          disabled={!studio.running}
          onClick={() => {
            setShift(!shift);
          }}
        >
          {shift ? 'SHIFT is held. Tap a pad' : 'Hold SHIFT'}
        </button>
      )}
      {holding && <small>Keep your finger on the pad, then let go.</small>}
    </ExerciseFrame>
  );
}
