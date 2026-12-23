import { useId, useState } from 'react';
import type { OrderQuestion } from '../../types/lesson';
import { shuffled } from '../exercises/shuffled';
import type { AnswerProps } from './answerProps';
import styles from './QuizCard.module.css';

/** Tap the items one after the other. A second tap takes an item out again. */
export function OrderAnswer({ question, solved, onAnswer, onChange }: AnswerProps<OrderQuestion>) {
  const promptId = useId();
  const { items } = question;
  const [placed, setPlaced] = useState<readonly string[]>([]);
  const order = solved ? items : placed;

  function tap(item: string) {
    setPlaced(placed.includes(item) ? placed.filter((other) => other !== item) : [...placed, item]);
    onChange();
  }

  return (
    <div className={styles.answer} role="group" aria-labelledby={promptId}>
      <p id={promptId} className={styles.prompt}>
        {question.prompt}
      </p>
      <p>{solved ? 'The right order:' : 'Tap them in order. Tap one again to take it out.'}</p>
      <div className={styles.order}>
        {(solved ? items : shuffled(items)).map((item) => {
          const position = order.indexOf(item);
          return (
            <button
              key={item}
              type="button"
              aria-pressed={position !== -1}
              disabled={solved}
              onClick={() => {
                tap(item);
              }}
            >
              <span className={styles.place}>{position === -1 ? '' : position + 1}</span>
              {item}
            </button>
          );
        })}
      </div>
      {!solved && (
        <button
          type="button"
          className="button buttonQuiet"
          disabled={placed.length < items.length}
          onClick={() => {
            const firstWrong = placed.findIndex((item, index) => item !== items[index]);
            onAnswer(
              firstWrong === -1,
              firstWrong > 0
                ? `The first ${firstWrong === 1 ? 'one is' : `${String(firstWrong)} are`} right.`
                : undefined,
            );
          }}
        >
          Check answer
        </button>
      )}
    </div>
  );
}
