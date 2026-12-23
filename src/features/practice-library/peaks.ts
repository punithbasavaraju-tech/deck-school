export const PEAK_COUNT = 90;

/** The loudest moment in each part of a sound, from 0 to 100, for drawing its shape. */
export function peaksOf(samples: ArrayLike<number>, count = PEAK_COUNT): number[] {
  const size = samples.length / count;
  const loudest = Array.from({ length: count }, (_, part) => {
    let peak = 0;
    const end = Math.floor((part + 1) * size);
    for (let i = Math.floor(part * size); i < end; i += 1)
      peak = Math.max(peak, Math.abs(samples[i] ?? 0));
    return peak;
  });
  const top = Math.max(...loudest);
  return loudest.map((peak) => (top > 0 ? Math.round((peak / top) * 100) : 0));
}
