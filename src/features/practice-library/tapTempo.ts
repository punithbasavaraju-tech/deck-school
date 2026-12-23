const LONGEST_GAP = 2000;
const FEWEST_TAPS = 5;

/** Adds a tap. A long pause means that the learner started again. */
export function withTap(taps: readonly number[], now: number): number[] {
  const last = taps.at(-1);
  return last !== undefined && now - last <= LONGEST_GAP ? [...taps, now] : [now];
}

/** The speed of a row of taps, or undefined while there are too few to trust. */
export function tappedBpm(taps: readonly number[]): number | undefined {
  const first = taps[0];
  const last = taps.at(-1);
  if (taps.length < FEWEST_TAPS || first === undefined || last === undefined) return undefined;
  return Math.round((60_000 * (taps.length - 1)) / (last - first));
}
