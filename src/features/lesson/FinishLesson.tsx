import { ArrowRight, CircleCheck } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router';
import { findLesson, findModule } from '../../content/modules';
import { getModuleStatus, getUpcomingLessons, isLessonComplete } from '../progress/progress';
import { useProgress } from '../progress/progressContext';
import styles from './FinishLesson.module.css';

interface Props {
  lessonId: string;
  criteria: readonly string[];
}

export function FinishLesson({ lessonId, criteria }: Props) {
  const { progress, completeLesson } = useProgress();
  const [ticked, setTicked] = useState<ReadonlySet<string>>(new Set());
  const [reminder, setReminder] = useState(false);
  const [justFinished, setJustFinished] = useState(false);

  if (isLessonComplete(progress, lessonId)) {
    return <LessonComplete lessonId={lessonId} takeFocus={justFinished} />;
  }

  return (
    <form
      className={styles.form}
      onSubmit={(event) => {
        event.preventDefault();
        if (ticked.size < criteria.length) {
          setReminder(true);
          return;
        }
        setJustFinished(true);
        completeLesson(lessonId);
      }}
    >
      <p>Tick each one when it is true for you. Only you can tell: the app cannot check.</p>
      {criteria.map((item) => (
        <label key={item}>
          <input
            type="checkbox"
            checked={ticked.has(item)}
            onChange={(event) => {
              const next = new Set(ticked);
              if (event.target.checked) next.add(item);
              else next.delete(item);
              setTicked(next);
              setReminder(false);
            }}
          />
          {item}
        </label>
      ))}
      <button type="submit" className="button">
        Mark lesson complete
      </button>
      <p role="status">
        {reminder && 'Tick every item first. If one is not true yet, go back to that step.'}
      </p>
    </form>
  );
}

function LessonComplete({ lessonId, takeFocus }: { lessonId: string; takeFocus: boolean }) {
  const { progress } = useProgress();
  const panelRef = useRef<HTMLDivElement>(null);
  const module = findModule(findLesson(lessonId)?.moduleId);
  // Carry on from this lesson, whichever one was opened last.
  const [next] = getUpcomingLessons({ ...progress, currentLessonId: lessonId });

  // The button that was pressed is gone, so move focus to what replaced it.
  useEffect(() => {
    if (takeFocus) panelRef.current?.focus();
  }, [takeFocus]);

  return (
    <div ref={panelRef} className={styles.complete} tabIndex={-1}>
      <h3>
        <CircleCheck aria-hidden="true" size={24} /> Lesson complete
      </h3>
      {module && getModuleStatus(progress, module) === 'completed' && (
        <p>
          You have finished module {module.number}, {module.title}.
        </p>
      )}
      <p>You can repeat the practice and questions whenever you like.</p>
      {next ? (
        <Link className="button" to={`/lesson/${next.id}`}>
          <span>
            Next: {next.number} {next.title}
          </span>
          <ArrowRight aria-hidden="true" size={20} />
        </Link>
      ) : (
        <Link className="button" to="/">
          Go to the dashboard
        </Link>
      )}
    </div>
  );
}
