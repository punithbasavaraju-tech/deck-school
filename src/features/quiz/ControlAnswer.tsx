import { useId, useState } from 'react';
import type { ControlQuestion } from '../../types/lesson';
import { DiagramPicker } from '../controller-guide/DiagramPicker';
import { findPart, type Part } from '../controller-guide/layout';
import { type View, viewOf } from '../controller-guide/views';
import type { AnswerProps } from './answerProps';
import styles from './QuizCard.module.css';

export function ControlAnswer({ question, solved, onAnswer }: AnswerProps<ControlQuestion>) {
  const promptId = useId();
  const [view, setView] = useState<View>('left');
  const target = findPart(question.parts[0] ?? '');

  function pick(part: Part | undefined) {
    if (!part || solved) return;
    onAnswer(question.parts.includes(part.id), `That is ${part.name}.`);
  }

  return (
    <div className={styles.answer} role="group" aria-labelledby={promptId}>
      <p id={promptId} className={styles.prompt}>
        {question.prompt}
      </p>
      <DiagramPicker
        view={solved && target ? viewOf(target) : view}
        onView={setView}
        highlights={solved ? question.parts.map((partId) => ({ partId })) : []}
        hint="Tap a control to answer."
        onPick={pick}
      />
    </div>
  );
}
