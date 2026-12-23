import { CircleCheck, CircleX } from 'lucide-react';
import { useState } from 'react';
import type { QuizQuestion } from '../../types/lesson';
import type { AnswerResult } from '../progress/progress';
import { ChoiceAnswer } from './ChoiceAnswer';
import { ControlAnswer } from './ControlAnswer';
import { OrderAnswer } from './OrderAnswer';
import styles from './QuizCard.module.css';

interface Props {
  question: QuizQuestion;
  /** Answered right on an earlier visit, so the card starts with the answer. */
  knownRight?: boolean;
  onResult: (result: AnswerResult) => void;
}

const HINTS = {
  choice: 'Choose another answer and check again.',
  scenario: 'Choose another answer and check again.',
  order: 'Change the order and check again.',
  control: 'Try again.',
};

/** One question of any kind. It can be tried as often as the learner likes. */
export function QuizCard({ question, knownRight = false, onResult }: Props) {
  const [result, setResult] = useState<AnswerResult | undefined>(knownRight ? 'right' : undefined);
  const [detail, setDetail] = useState<string>();
  const [round, setRound] = useState(0);

  function answer(right: boolean, said?: string) {
    const next = right ? 'right' : 'wrong';
    setResult(next);
    setDetail(said);
    onResult(next);
  }

  const shared = {
    solved: result === 'right',
    onAnswer: answer,
    onChange: () => {
      setResult(undefined);
    },
  };
  // The key gives each new round an empty answer.
  return (
    <div className={styles.card}>
      {question.kind === 'order' ? (
        <OrderAnswer {...shared} key={round} question={question} />
      ) : question.kind === 'control' ? (
        <ControlAnswer {...shared} key={round} question={question} />
      ) : (
        <ChoiceAnswer {...shared} key={round} question={question} />
      )}
      <div role="status">
        {result && (
          <p className={styles.result} data-correct={result === 'right' || undefined}>
            {result === 'right' ? (
              <CircleCheck aria-hidden="true" size={22} />
            ) : (
              <CircleX aria-hidden="true" size={22} />
            )}
            <span>
              <strong>{result === 'right' ? 'Correct.' : 'Not quite.'}</strong>{' '}
              {result === 'right'
                ? question.explanation
                : `${detail ? `${detail} ` : ''}${HINTS[question.kind]}`}
            </span>
          </p>
        )}
      </div>
      {result === 'right' && (
        <button
          type="button"
          className="button buttonQuiet"
          onClick={() => {
            setResult(undefined);
            setRound(round + 1);
          }}
        >
          Try it again
        </button>
      )}
    </div>
  );
}
