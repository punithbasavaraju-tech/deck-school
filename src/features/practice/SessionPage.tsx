import { CircleCheck, Clock, ListMusic } from 'lucide-react';
import { useEffect, useId, useRef, useState } from 'react';
import { Link, useParams } from 'react-router';
import { PageHeader } from '../../components/ui/PageHeader';
import { findModule } from '../../content/modules';
import { findSession, type PracticeSession } from '../../content/sessions';
import { StepPlayer } from '../lesson/StepPlayer';
import { NotFoundPage } from '../not-found/NotFoundPage';
import { useLibrary } from '../practice-library/libraryContext';
import { PairPlanner } from '../practice-library/PairPlanner';
import { Checklist } from '../progress/Checklist';
import { isTicked } from '../progress/progress';
import { useProgress } from '../progress/progressContext';
import styles from './SessionPage.module.css';
import { suggestSession, timesDone } from './suggestSession';

export function SessionPage() {
  const { sessionId } = useParams();
  const session = findSession(sessionId);
  if (!session) return <NotFoundPage />;
  return <Session key={session.id} session={session} />;
}

function Session({ session }: { session: PracticeSession }) {
  const id = useId();
  const { slots } = useLibrary();
  const { progress, finishSession } = useProgress();
  /** How many results were ticked when the session was finished. */
  const [reached, setReached] = useState<number>();
  const module = findModule(session.moduleId);

  return (
    <>
      <p className={styles.position}>
        <Link to="/practice">Practice sessions</Link>
      </p>
      <PageHeader title={session.title} intro={session.goal} />
      <ul className={styles.facts}>
        <li>
          <Clock aria-hidden="true" size={18} /> About {session.minutes} minutes
        </li>
        <li>
          <ListMusic aria-hidden="true" size={18} />{' '}
          {session.tracks === 0
            ? 'No music needed'
            : `Uses ${String(session.tracks)} ${session.tracks === 1 ? 'track' : 'tracks'}`}
        </li>
        {module && (
          <li>
            Taught in <Link to={`/learn/${module.id}`}>module {module.number}</Link>
          </li>
        )}
      </ul>

      {session.tracks === 2 && slots && (
        <section className={styles.section} aria-labelledby={`${id}-tracks`}>
          <h2 id={`${id}-tracks`}>Your two tracks</h2>
          <PairPlanner slots={slots} />
        </section>
      )}
      <section className={styles.section} aria-labelledby={`${id}-steps`}>
        <h2 id={`${id}-steps`}>Do it at your controller</h2>
        <StepPlayer lessonId={session.id} steps={session.steps} mode="do" />
      </section>
      <section className={styles.section} aria-labelledby={`${id}-results`}>
        <h2 id={`${id}-results`}>How did it go?</h2>
        {reached === undefined ? (
          <>
            <p>Tick what really happened. The app cannot hear you.</p>
            <Checklist ownerId={session.id} items={session.results} />
            <button
              type="button"
              className="button"
              onClick={() => {
                setReached(
                  session.results.filter((_, index) => isTicked(progress, session.id, index))
                    .length,
                );
                finishSession(session.id);
              }}
            >
              Finish the session
            </button>
          </>
        ) : (
          <Finished
            session={session}
            reached={reached}
            onAgain={() => {
              setReached(undefined);
              window.scrollTo(0, 0);
            }}
          />
        )}
      </section>
    </>
  );
}

interface FinishedProps {
  session: PracticeSession;
  reached: number;
  onAgain: () => void;
}

function Finished({ session, reached, onAgain }: FinishedProps) {
  const { progress } = useProgress();
  const panelRef = useRef<HTMLDivElement>(null);
  const times = timesDone(progress, session);
  const next = suggestSession(progress);

  // The button that was pressed is gone, so move focus to what replaced it.
  useEffect(() => {
    panelRef.current?.focus();
  }, []);

  return (
    <div ref={panelRef} className={styles.finished} tabIndex={-1}>
      <h3>
        <CircleCheck aria-hidden="true" size={24} /> Session saved
      </h3>
      <p>
        You reached {reached} of {session.results.length} results. You have done this session{' '}
        {times === 1 ? 'once' : `${String(times)} times`}.
      </p>
      {reached < session.results.length && <p>Come back to it tomorrow. Short and often works.</p>}
      <div className={styles.actions}>
        <button type="button" className="button buttonQuiet" onClick={onAgain}>
          Do it again
        </button>
        {next && next.id !== session.id && (
          <Link className="button" to={`/practice/${next.id}`}>
            Next: {next.title}
          </Link>
        )}
      </div>
    </div>
  );
}
