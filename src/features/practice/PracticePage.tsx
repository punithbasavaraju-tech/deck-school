import { ArrowRight, CircleCheck, Circle } from 'lucide-react';
import { Link } from 'react-router';
import { PageHeader } from '../../components/ui/PageHeader';
import { findModule } from '../../content/modules';
import { SESSIONS } from '../../content/sessions';
import { useProgress } from '../progress/progressContext';
import { REVIEW_LENGTH } from '../quiz/reviewQuestions';
import styles from './PracticePage.module.css';
import { isSessionReady, suggestSession, timesDone } from './suggestSession';

export function PracticePage() {
  const { progress } = useProgress();
  const suggested = suggestSession(progress);
  return (
    <>
      <PageHeader
        title="Practice sessions"
        intro="Short sessions to do at your controller, one step at a time."
      />
      <div className={styles.starts}>
        {suggested && (
          <section className={styles.card} aria-labelledby="suggested-heading">
            <p className={styles.kicker}>Good for you now</p>
            <h2 id="suggested-heading">{suggested.title}</h2>
            <p>{suggested.goal}</p>
            <Link className="button" to={`/practice/${suggested.id}`}>
              Start, about {suggested.minutes} minutes <ArrowRight aria-hidden="true" size={20} />
            </Link>
          </section>
        )}
        <section className={styles.card} aria-labelledby="quiz-heading">
          <p className={styles.kicker}>No controller nearby?</p>
          <h2 id="quiz-heading">Quick quiz</h2>
          <p>{REVIEW_LENGTH} questions. The ones you got wrong come back first.</p>
          <Link className="button buttonQuiet" to="/practice/quick-quiz">
            Start the quiz
          </Link>
        </section>
      </div>

      <section className={styles.section} aria-labelledby="sessions-heading">
        <h2 id="sessions-heading">All sessions</h2>
        <ol className={styles.list}>
          {SESSIONS.map((session) => {
            const times = timesDone(progress, session);
            const Icon = times > 0 ? CircleCheck : Circle;
            return (
              <li key={session.id}>
                <Link to={`/practice/${session.id}`} data-done={times > 0 || undefined}>
                  <Icon aria-hidden="true" size={22} />
                  <span>
                    <strong>{session.title}</strong>
                    <small>
                      {session.minutes} minutes
                      {times > 0 && ` · Done ${times === 1 ? 'once' : `${String(times)} times`}`}
                      {!isSessionReady(progress, session) &&
                        ` · Easier after module ${String((findModule(session.moduleId)?.number ?? 1) - 1)}`}
                    </small>
                  </span>
                </Link>
              </li>
            );
          })}
        </ol>
      </section>
    </>
  );
}
