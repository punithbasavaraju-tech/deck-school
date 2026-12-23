import { useState } from 'react';
import type { QuizQuestion } from '../../types/lesson';
import { countRight } from '../progress/progress';
import { useProgress } from '../progress/progressContext';
import { QuizCard } from './QuizCard';

export function LessonQuiz({ questions }: { questions: readonly QuizQuestion[] }) {
  const { progress, recordAnswer } = useProgress();
  // Only the answers from earlier visits start solved. New ones are shown by the cards.
  const [before] = useState(progress.answers);
  return (
    <>
      <p>
        <strong>
          {countRight(progress, questions)} of {questions.length} right.
        </strong>{' '}
        Try each question as many times as you like.
      </p>
      {questions.map((question) => (
        <QuizCard
          key={question.id}
          question={question}
          knownRight={before?.[question.id] === 'right'}
          onResult={(result) => {
            recordAnswer(question.id, result);
          }}
        />
      ))}
    </>
  );
}
