let stopCurrent: (() => void) | undefined;

/** Stops whatever is playing, so that a lesson never plays two things at once. */
export function takeSound(stop: () => void): () => void {
  stopCurrent?.();
  stopCurrent = stop;
  return () => {
    if (stopCurrent === stop) stopCurrent = undefined;
  };
}
