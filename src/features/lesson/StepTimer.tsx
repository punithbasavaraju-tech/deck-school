import { Timer } from 'lucide-react';
import { useEffect, useState } from 'react';

const clock = (seconds: number) =>
  `${String(Math.floor(seconds / 60))}:${String(seconds % 60).padStart(2, '0')}`;

export function StepTimer({ seconds }: { seconds: number }) {
  const [endsAt, setEndsAt] = useState<number>();
  const [left, setLeft] = useState(seconds);

  useEffect(() => {
    if (endsAt === undefined) return;
    const tick = setInterval(() => {
      const remaining = Math.max(0, Math.ceil((endsAt - Date.now()) / 1000));
      setLeft(remaining);
      if (remaining === 0) setEndsAt(undefined);
    }, 200);
    return () => {
      clearInterval(tick);
    };
  }, [endsAt]);

  const running = endsAt !== undefined;
  return (
    <button
      type="button"
      className="button buttonQuiet"
      onClick={() => {
        setLeft(seconds);
        setEndsAt(running ? undefined : Date.now() + seconds * 1000);
      }}
    >
      <Timer aria-hidden="true" size={20} />
      {running
        ? `${clock(left)} left. Stop`
        : left === 0
          ? 'Time is up. Start again'
          : `Start a ${clock(seconds)} timer`}
    </button>
  );
}
