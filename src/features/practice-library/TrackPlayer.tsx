import { Pause, Play } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { takeSound } from '../exercises/sound/oneAtATime';
import { asTime } from './time';
import styles from './TrackPlayer.module.css';

interface Props {
  name: string;
  /** An address, or a file kept on this device. */
  source: string | Blob;
  peaks: readonly number[];
  seconds: number | undefined;
}

/** Plays one track. The drawing of the sound is also the slider to move through it. */
export function TrackPlayer({ name, source, peaks, seconds }: Props) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const releaseRef = useRef<() => void>(undefined);
  const [playing, setPlaying] = useState(false);
  const [position, setPosition] = useState(0);
  const [loading, setLoading] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const audio = audioRef.current;
    if (audio && typeof source !== 'string') audio.src = URL.createObjectURL(source);
    return () => {
      if (!audio) return;
      audio.pause();
      URL.revokeObjectURL(audio.src);
      audio.removeAttribute('src');
      releaseRef.current?.();
    };
  }, [source]);

  /** Fetches a whole course track, because not every web host lets a player skip ahead. */
  async function fetchTrack(audio: HTMLAudioElement, url: string) {
    setLoading(true);
    try {
      const response = await fetch(url);
      if (!response.ok) throw new Error(`Track not found: ${url}`);
      const blob = await response.blob();
      if (!audio.isConnected) return;
      audio.src = URL.createObjectURL(blob);
      audio.currentTime = position;
    } finally {
      setLoading(false);
    }
  }

  async function toggle() {
    const audio = audioRef.current;
    if (!audio) return;
    if (playing) {
      audio.pause();
      return;
    }
    setFailed(false);
    try {
      if (typeof source === 'string' && !audio.hasAttribute('src')) await fetchTrack(audio, source);
      if (audio.isConnected) await audio.play();
    } catch (error) {
      // Pausing before the sound starts is not a fault.
      if (!(error instanceof DOMException && error.name === 'AbortError')) setFailed(true);
    }
  }

  const length = seconds ?? 0;
  const done = length > 0 ? position / length : 0;
  return (
    <div className={styles.player}>
      <audio
        ref={audioRef}
        preload="metadata"
        onPlay={(event) => {
          const audio = event.currentTarget;
          releaseRef.current = takeSound(() => {
            audio.pause();
          });
          setPlaying(true);
        }}
        onPause={() => {
          releaseRef.current?.();
          setPlaying(false);
        }}
        onTimeUpdate={(event) => {
          setPosition(event.currentTarget.currentTime);
        }}
      />
      <button
        type="button"
        className={styles.toggle}
        aria-label={`${playing ? 'Pause' : 'Play'} ${name}`}
        disabled={loading}
        onClick={() => void toggle()}
      >
        {playing ? <Pause aria-hidden="true" /> : <Play aria-hidden="true" />}
      </button>
      <div className={styles.sound}>
        <svg viewBox="0 0 90 100" preserveAspectRatio="none" aria-hidden="true">
          {(peaks.length > 0 ? peaks : Array.from({ length: 90 }, () => 20)).map((peak, index) => (
            <rect
              key={index}
              data-done={(index + 0.5) / 90 < done || undefined}
              x={index + 0.15}
              y={50 - Math.max(peak, 4) / 2}
              width={0.7}
              height={Math.max(peak, 4)}
            />
          ))}
        </svg>
        {length > 0 && (
          <input
            type="range"
            aria-label={`Position in ${name}`}
            aria-valuetext={`${asTime(position)} of ${asTime(length)}`}
            min={0}
            max={length}
            step={1}
            value={Math.min(position, length)}
            onChange={(event) => {
              const next = Number(event.target.value);
              setPosition(next);
              if (audioRef.current) audioRef.current.currentTime = next;
            }}
          />
        )}
      </div>
      <p className={styles.time}>
        {loading ? 'Loading… ' : asTime(position)}
        {length > 0 && ` / ${asTime(length)}`}
      </p>
      {failed && (
        <p className={styles.failed} role="alert">
          This track could not be played. Check your connection for a course track, or replace the
          file.
        </p>
      )}
    </div>
  );
}
