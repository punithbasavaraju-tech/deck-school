import { useState } from 'react';
import type { ChoiceQuestion } from '../../types/lesson';
import type { AnswerProps } from './answerProps';
import styles from './QuizCard.module.css';

export function ChoiceAnswer(props: AnswerProps<ChoiceQuestion>) {
  const { question, solved, onAnswer, onChange } = props;
  const [chosen, setChosen] = useState<number>();
  const shown = solved ? question.answer : chosen;
  return (
    <form
      className={styles.answer}
      onSubmit={(event) => {
        event.preventDefault();
        onAnswer(chosen === question.answer);
      }}
    >
      <fieldset>
        <legend>
          {question.situation && <span className={styles.situation}>{question.situation}</span>}
          {question.prompt}
        </legend>
        {question.options.map((option, index) => (
          <label key={option}>
            <input
              type="radio"
              name={question.id}
              checked={shown === index}
              onChange={() => {
                setChosen(index);
                onChange();
              }}
            />
            {option}
          </label>
        ))}
      </fieldset>
      {!solved && (
        <button type="submit" className="button buttonQuiet" disabled={chosen === undefined}>
          Check answer
        </button>
      )}
    </form>
  );
}
