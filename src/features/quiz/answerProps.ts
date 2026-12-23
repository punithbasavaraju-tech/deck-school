import type { QuizQuestion } from '../../types/lesson';

export interface AnswerProps<Question extends QuizQuestion> {
  question: Question;
  /** Shows the right answer and takes no more. */
  solved: boolean;
  onAnswer: (right: boolean, detail?: string) => void;
  /** The learner changed an answer that was already checked. */
  onChange: () => void;
}
