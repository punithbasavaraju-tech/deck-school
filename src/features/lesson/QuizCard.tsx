import { CircleCheck, CircleX } from 'lucide-react';
import { useState } from 'react';
import type { QuizQuestion } from '../../types/lesson';
import styles from './QuizCard.module.css';

export function QuizCard({ question }: { question: QuizQuestion }) {
  const [chosen, setChosen] = useState<number>();
  const [checked, setChecked] = useState<number>();
  const correct = checked === question.answer;

  return (
    <form
      className={styles.card}
      onSubmit={(event) => {
        event.preventDefault();
        setChecked(chosen);
      }}
    >
      <fieldset>
        <legend>{question.prompt}</legend>
        {question.options.map((option, index) => (
          <label key={option}>
            <input
              type="radio"
              name={question.id}
              checked={chosen === index}
              onChange={() => {
                setChosen(index);
                setChecked(undefined);
              }}
            />
            {option}
          </label>
        ))}
      </fieldset>
      <button type="submit" className="button buttonQuiet" disabled={chosen === undefined}>
        Check answer
      </button>
      <div role="status">
        {checked !== undefined && (
          <p className={styles.result} data-correct={correct || undefined}>
            {correct ? (
              <CircleCheck aria-hidden="true" size={22} />
            ) : (
              <CircleX aria-hidden="true" size={22} />
            )}
            <span>
              <strong>{correct ? 'Correct.' : 'Not quite.'}</strong>{' '}
              {correct ? question.explanation : 'Choose another answer and check again.'}
            </span>
          </p>
        )}
      </div>
    </form>
  );
}
