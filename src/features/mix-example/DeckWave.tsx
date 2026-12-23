import { useEffect, useMemo, useRef } from 'react';
import styles from './MixExample.module.css';

const HEIGHT = 56;
/** Beats shown on each side of the play line. */
const REACH = 6;
const SLICES_PER_BEAT = 16;

/** The loudest point in each sixteenth of a beat. */
function readPeaks(buffer: AudioBuffer, bpm: number): Float32Array {
  const samples = buffer.getChannelData(0);
  const slice = (buffer.sampleRate * 60) / bpm / SLICES_PER_BEAT;
  return Float32Array.from({ length: Math.floor(samples.length / slice) }, (_, index) => {
    let peak = 0;
    const end = Math.floor((index + 1) * slice);
    for (let i = Math.floor(index * slice); i < end; i += 4)
      peak = Math.max(peak, Math.abs(samples[i] ?? 0));
    return peak;
  });
}

interface Props {
  buffer: AudioBuffer | undefined;
  beat: number;
  trackBpm: number;
  /** How bright to draw it, from 0 to 1. */
  strength: number;
}

/** The track sliding past a fixed play line, as in DJUCED. */
export function DeckWave({ buffer, beat, trackBpm, strength }: Props) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const peaks = useMemo(() => buffer && readPeaks(buffer, trackBpm), [buffer, trackBpm]);

  useEffect(() => {
    const element = canvas.current;
    const pen = element?.getContext('2d');
    if (!element || !pen) return;
    const width = element.clientWidth;
    const scale = Math.min(2, window.devicePixelRatio);
    if (element.width !== Math.round(width * scale)) {
      element.width = Math.round(width * scale);
      element.height = HEIGHT * scale;
    }
    pen.setTransform(scale, 0, 0, scale, 0, 0);
    pen.clearRect(0, 0, width, HEIGHT);
    const perBeat = width / (REACH * 2);
    const place = (at: number) => width / 2 + (at - beat) * perBeat;
    for (let mark = Math.max(0, Math.ceil(beat - REACH)); mark < beat + REACH; mark += 1) {
      pen.fillStyle = mark % 4 === 0 ? '#f7f4ee' : '#6b6862';
      pen.fillRect(place(mark), 0, mark % 4 === 0 ? 2 : 1, HEIGHT);
    }
    pen.globalAlpha = strength;
    pen.fillStyle = '#e58a4b';
    if (peaks) {
      const first = Math.max(0, Math.floor((beat - REACH) * SLICES_PER_BEAT));
      const last = Math.min(peaks.length, (beat + REACH) * SLICES_PER_BEAT);
      for (let index = first; index < last; index += 1) {
        const size = Math.max(1, (peaks[index] ?? 0) * (HEIGHT - 8));
        pen.fillRect(
          place(index / SLICES_PER_BEAT),
          (HEIGHT - size) / 2,
          Math.max(1, perBeat / SLICES_PER_BEAT - 0.5),
          size,
        );
      }
    }
    pen.globalAlpha = 1;
    pen.fillStyle = '#ff7a6e';
    pen.fillRect(width / 2 - 1, 0, 3, HEIGHT);
  });

  return <canvas ref={canvas} className={styles.wave} aria-hidden="true" />;
}
