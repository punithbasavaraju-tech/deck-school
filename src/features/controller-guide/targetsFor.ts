import { partsOfControl } from './partsOfControl';

/** Two targets from each control at most, so that a round stays short. */
export function targetsFor(controlIds: readonly string[], limit: number): string[] {
  const perControl = controlIds.map((controlId, index) => {
    const parts = partsOfControl(controlId, index % 2 === 0 ? 'A' : 'B');
    return parts.length > 3 ? [parts[0], parts[5] ?? parts[2]] : parts.slice(0, 2);
  });
  const firsts = perControl.map((parts) => parts[0]);
  const seconds = perControl.map((parts) => parts[1]);
  return [...firsts, ...seconds].filter((id) => id !== undefined).slice(0, limit);
}
