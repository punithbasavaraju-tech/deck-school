import { useEffect, useRef, useState } from 'react';
import { takeSound } from './sound/oneAtATime';
import { soundIsAvailable, Studio } from './sound/Studio';

/**
 * Opens a studio when the learner presses start, calls `onFrame` while it runs,
 * and closes it when the learner stops, leaves the page or hides it.
 */
export function useStudio<Rig>(
  build: (studio: Studio) => Rig,
  onFrame: (rig: Rig, studio: Studio) => void,
) {
  const current = useRef<{ studio: Studio; rig: Rig } | undefined>(undefined);
  const frame = useRef(onFrame);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    frame.current = onFrame;
  });

  useEffect(() => {
    if (!running) return;
    let request = 0;
    const release = takeSound(() => {
      setRunning(false);
    });
    const loop = () => {
      if (current.current) frame.current(current.current.rig, current.current.studio);
      request = requestAnimationFrame(loop);
    };
    request = requestAnimationFrame(loop);
    const hide = () => {
      if (document.hidden) setRunning(false);
    };
    document.addEventListener('visibilitychange', hide);
    return () => {
      release();
      cancelAnimationFrame(request);
      document.removeEventListener('visibilitychange', hide);
      current.current?.studio.close();
      current.current = undefined;
    };
  }, [running]);

  return {
    running,
    available: soundIsAvailable(),
    start() {
      const studio = new Studio();
      current.current = { studio, rig: build(studio) };
      setRunning(true);
    },
    stop() {
      setRunning(false);
    },
    /** Do something with the sound, if it is on. */
    use(action: (rig: Rig, studio: Studio) => void) {
      if (current.current) action(current.current.rig, current.current.studio);
    },
  };
}
