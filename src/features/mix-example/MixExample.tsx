import { CircleAlert, Headphones, Play, Square } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { findTrack, sectionAt } from '../../content/tracks';
import { BeatLights } from '../exercises/ExerciseFrame';
import { takeSound } from '../exercises/sound/oneAtATime';
import { peakOf, soundIsAvailable } from '../exercises/sound/Studio';
import { DeckWave } from './DeckWave';
import styles from './MixExample.module.css';
import { MixPlayer } from './MixPlayer';
import {
  type ControlKey,
  controlAt,
  controlsUsed,
  crossfaderLevel,
  deckAt,
  type MixExampleSpec,
  type MixVersion,
  rampsFor,
  segmentsFor,
  type Side,
  SIDES,
} from './timeline';

type Status = 'ready' | 'loading' | 'playing' | 'failed';

const NAMES: Record<string, string> = {
  gain: 'GAIN',
  high: 'HIGH',
  mid: 'MID',
  low: 'LOW',
  filter: 'FILTER',
  volume: 'Fader',
  fx: 'Effect',
};

/** Plays a short mix made with the course tracks, and shows every control as it moves. */
export function MixExample({ spec }: { spec: MixExampleSpec }) {
  const [chosen, setChosen] = useState(0);
  const [status, setStatus] = useState<Status>('ready');
  const [now, setNow] = useState({ beat: 0, peak: 0 });
  const [waves, setWaves] = useState<MixPlayer['buffers']>({});
  const player = useRef<MixPlayer | undefined>(undefined);
  const version = spec[chosen] ?? spec[0];

  useEffect(() => {
    if (status !== 'playing' && status !== 'loading') return;
    let request = 0;
    const stop = () => {
      setStatus('ready');
    };
    const release = takeSound(stop);
    const loop = () => {
      const current = player.current;
      if (current) {
        if (current.beat >= version.beats) {
          stop();
          return;
        }
        setNow({ beat: current.beat, peak: peakOf(current.meter) });
      }
      request = requestAnimationFrame(loop);
    };
    request = requestAnimationFrame(loop);
    const hide = () => {
      if (document.hidden) stop();
    };
    document.addEventListener('visibilitychange', hide);
    return () => {
      release();
      cancelAnimationFrame(request);
      document.removeEventListener('visibilitychange', hide);
    };
  }, [status, version]);

  useEffect(
    () => () => {
      player.current?.close();
    },
    [],
  );

  function play(index: number) {
    const next = spec[index] ?? spec[0];
    player.current?.close();
    const made = new MixPlayer(next);
    player.current = made;
    setChosen(index);
    setNow({ beat: 0, peak: 0 });
    setStatus('loading');
    made.start().then(
      () => {
        if (player.current !== made) return;
        setWaves(made.buffers);
        setStatus('playing');
      },
      () => {
        if (player.current === made) setStatus('failed');
      },
    );
  }

  function stop() {
    player.current?.close();
    player.current = undefined;
    setStatus('ready');
  }

  const playing = status === 'playing';
  const said = version.moves.filter(({ say }) => say);
  const current = playing ? said.findLastIndex(({ at }) => now.beat >= at) : -1;
  const next = said[current + 1];
  return (
    <div className={styles.example}>
      {spec.length > 1 && (
        <div className={styles.versions} role="group" aria-label="Versions to compare">
          {spec.map(({ label }, index) => (
            <button
              key={label}
              type="button"
              aria-pressed={index === chosen}
              onClick={() => {
                if (status === 'ready' || status === 'failed') {
                  setChosen(index);
                  setNow({ beat: 0, peak: 0 });
                } else play(index);
              }}
            >
              {label}
            </button>
          ))}
        </div>
      )}
      <div className={styles.transport}>
        <button
          type="button"
          className={playing || status === 'loading' ? 'button buttonQuiet' : 'button'}
          disabled={!soundIsAvailable()}
          onClick={
            playing || status === 'loading'
              ? stop
              : () => {
                  play(chosen);
                }
          }
        >
          {playing || status === 'loading' ? (
            <Square aria-hidden="true" size={18} />
          ) : (
            <Play aria-hidden="true" size={18} />
          )}
          {status === 'loading' ? 'Loading' : playing ? 'Stop' : 'Play the example'}
        </button>
        <BeatLights beat={playing ? now.beat : undefined} />
      </div>
      {status === 'failed' && (
        <p role="alert">
          <CircleAlert aria-hidden="true" size={20} /> The tracks did not load. Check your
          connection and try again.
        </p>
      )}
      <progress
        max={version.beats}
        value={playing ? now.beat : 0}
        aria-label="Progress through the example"
      />
      <div className={styles.words} aria-live="polite">
        <strong>{said[current]?.say ?? said[0]?.say}</strong>
      </div>
      <p className={styles.next}>
        {playing && next
          ? `Next in ${String(Math.max(1, Math.ceil(next.at - now.beat)))}: ${next.say ?? ''}`
          : ' '}
      </p>
      {SIDES.map((side) => (
        <Deck
          key={side}
          side={side}
          version={version}
          beat={now.beat}
          buffer={status === 'ready' || playing ? waves[side] : undefined}
        />
      ))}
      <Desk version={version} beat={now.beat} peak={playing ? now.peak : 0} playing={playing} />
    </div>
  );
}

interface DeckProps {
  side: Side;
  version: MixVersion;
  beat: number;
  buffer: AudioBuffer | undefined;
}

function Deck({ side, version, beat, buffer }: DeckProps) {
  const id = side === 'A' ? version.A : version.B;
  if (!id) return null;
  const track = findTrack(id);
  const deck = deckAt(version, segmentsFor(version, side), beat);
  const level =
    controlAt(version, `${side}.volume`, beat) *
    crossfaderLevel(side, controlAt(version, 'crossfader', beat));
  const inPhones = controlAt(version, `${side}.phones`, beat) > 0;
  const heard = deck.playing && level > 0.05;
  return (
    <div className={styles.deck}>
      <p>
        <strong>{side}</strong> {track.title}
        <span>{deck.bpm.toFixed(1)} BPM</span>
      </p>
      <DeckWave
        buffer={buffer}
        beat={deck.beat}
        trackBpm={track.bpm}
        strength={heard ? Math.max(0.35, level / 0.8) : inPhones ? 0.6 : 0.2}
      />
      <p className={styles.state}>
        {deck.playing
          ? `${sectionAt(deck.beat)}, bar ${String(Math.floor(deck.beat / 4) + 1)}`
          : 'Stopped'}
        <span>
          {inPhones && <Headphones aria-hidden="true" size={16} />}
          {heard ? 'You hear it' : inPhones ? 'Headphones only' : 'Silent'}
        </span>
      </p>
    </div>
  );
}

interface DeskProps {
  version: MixVersion;
  beat: number;
  peak: number;
  playing: boolean;
}

/** The controls that this example uses, moving by themselves. */
function Desk({ version, beat, peak, playing }: DeskProps) {
  const keys = controlsUsed(version).filter((key) => !key.endsWith('.phones'));
  const pressed = playing
    ? version.moves.findLast(({ press, at }) => press && beat >= at && beat < at + 2)
    : undefined;
  const presses = [...new Set(version.moves.flatMap(({ press }) => press ?? []))];
  return (
    <>
      {keys.length > 0 && (
        <div className={styles.desk} aria-hidden="true">
          {SIDES.map((side) => {
            const mine = keys.filter((key) => key.startsWith(side));
            return (
              mine.length > 0 && (
                <div key={side} className={styles.side}>
                  <strong>Deck {side}</strong>
                  <div>
                    {mine.map((key) => (
                      <Control key={key} name={key} version={version} beat={beat} live={playing} />
                    ))}
                  </div>
                </div>
              )
            );
          })}
          {keys.includes('crossfader') && (
            <Control name="crossfader" version={version} beat={beat} live={playing} />
          )}
        </div>
      )}
      {presses.length > 0 && (
        <div className={styles.presses} aria-hidden="true">
          {presses.map((press) => (
            <span key={press} data-on={pressed?.press === press || undefined}>
              {press}
            </span>
          ))}
        </div>
      )}
      <div className={styles.level} aria-hidden="true">
        <span>Level</span>
        <div data-red={peak > 1 || undefined}>
          <i style={{ width: `${String(Math.min(100, peak * 80))}%` }} />
        </div>
      </div>
    </>
  );
}

interface ControlProps {
  name: ControlKey;
  version: MixVersion;
  beat: number;
  live: boolean;
}

function Control({ name, version, beat, live }: ControlProps) {
  const value = controlAt(version, name, beat);
  const kind = name.split('.')[1] ?? name;
  const moving =
    live && rampsFor(version, name).some(({ start, end }) => beat >= start && beat < end + 1);
  if (name === 'crossfader' || kind === 'volume')
    return (
      <span
        className={name === 'crossfader' ? styles.crossfader : styles.fader}
        data-on={moving || undefined}
      >
        <span>
          <i
            style={
              name === 'crossfader'
                ? { left: `${String(value * 100)}%` }
                : { bottom: `${String(value * 100)}%` }
            }
          />
        </span>
        {name === 'crossfader' ? 'A   Crossfader   B' : NAMES[kind]}
      </span>
    );
  return (
    <span className={styles.knob} data-on={moving || undefined}>
      <svg viewBox="-24 -24 48 48">
        <circle r={19} />
        <path d="M0-6V-17" transform={`rotate(${String((value - 0.5) * 280)})`} />
      </svg>
      {NAMES[kind]}
    </span>
  );
}
