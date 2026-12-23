import { useState } from 'react';
import { Link } from 'react-router';
import { PageHeader } from '../../components/ui/PageHeader';
import { findLesson } from '../../content/modules';
import { shuffle } from '../controller-guide/shuffle';
import { useProgress } from '../progress/progressContext';
import type { AnswerResult } from '../progress/progress';
import styles from './QuickQuizPage.module.css';
import { QuizCard } from './QuizCard';
import { reviewQuestions } from './reviewQuestions';

export function QuickQuizPage() {
  const [round, setRound] = useState(0);
  return (
    <>
      <p className={styles.position}>
        <Link to="/practice">Practice sessions</Link>
      </p>
      <PageHeader title="Quick quiz" intro="Answer from memory, then check." />
      <Round
        key={round}
        onAgain={() => {
          setRound(round + 1);
        }}
      />
    </>
  );
}

function Round({ onAgain }: { onAgain: () => void }) {
  const { progress, recordAnswer } = useProgress();
  // Chosen once, so that answering does not change the questions still to come.
  const [items] = useState(() => reviewQuestions(progress, shuffle));
  const [position, setPosition] = useState(0);
  const [firstTries, setFirstTries] = useState<Readonly<Record<string, AnswerResult>>>({});
  const item = items[position];

  if (!item) {
    const right = Object.values(firstTries).filter((result) => result === 'right').length;
    const missed = items.filter(({ question }) => firstTries[question.id] !== 'right');
    const lessons = [...new Set(missed.map(({ lessonId }) => lessonId))]
      .map(findLesson)
      .filter((lesson) => lesson !== undefined);
    return (
      <div className={styles.score} role="status">
        <h2>
          {right} of {items.length} right the first time
        </h2>
        {lessons.length > 0 ? (
          <>
            <p>Look at these again:</p>
            <ul>
              {lessons.map(({ id, number, title }) => (
                <li key={id}>
                  <Link to={`/lesson/${id}`}>
                    Lesson {number}: {title}
                  </Link>
                </li>
              ))}
            </ul>
          </>
        ) : (
          <p>Every one. Try it on the controller next.</p>
        )}
        <button type="button" className="button" onClick={onAgain}>
          Another round
        </button>
      </div>
    );
  }

  const { question } = item;
  return (
    <div className={styles.round}>
      <p className={styles.count} aria-live="polite">
        Question {position + 1} of {items.length}
      </p>
      <QuizCard
        key={question.id}
        question={question}
        onResult={(result) => {
          if (!(question.id in firstTries)) setFirstTries({ ...firstTries, [question.id]: result });
          recordAnswer(question.id, result);
        }}
      />
      <button
        type="button"
        className="button"
        onClick={() => {
          setPosition(position + 1);
        }}
      >
        {question.id in firstTries ? 'Next' : 'Skip'}
      </button>
    </div>
  );
}
