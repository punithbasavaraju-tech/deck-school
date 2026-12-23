export type TapGoal = 'beat' | 'one' | 'phrase' | 'bpm' | 'scratch';

/** How far a tap is from the nearest target, in beats. Below zero is early. */
export function judgeTap(position: number, every: number): number {
  return position - Math.round(position / every) * every;
}

export function bpmFromTaps(times: readonly number[]): number {
  const first = times[0];
  const last = times[times.length - 1];
  if (first === undefined || last === undefined || last <= first) return 0;
  return (60 * (times.length - 1)) / (last - first);
}

/** How far deck B is ahead of deck A, from -0.5 to 0.5 of a beat. */
export function beatGap(a: number, b: number): number {
  const gap = (((b - a) % 1) + 1) % 1;
  return gap > 0.5 ? gap - 1 : gap;
}

/** The four red arrows of the Beatmatch Guide for a deck that follows the master. */
export function guideArrows(bpmMaster: number, bpmDeck: number, gap: number) {
  return {
    tempoUp: bpmDeck - bpmMaster > 0.1,
    tempoDown: bpmMaster - bpmDeck > 0.1,
    alignLeft: gap < -0.07,
    alignRight: gap > 0.07,
  };
}
