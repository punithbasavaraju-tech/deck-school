import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { expect, it, vi } from 'vitest';
import { LESSON_CONTENT } from '../../content/lessons';
import type { QuizQuestion } from '../../types/lesson';
import { EMPTY_PROGRESS } from '../progress/progress';
import { QuizCard } from './QuizCard';
import { REVIEW_LENGTH, reviewQuestions } from './reviewQuestions';

const button = (name: string | RegExp) => screen.getByRole('button', { name });

function open(question: QuizQuestion, knownRight = false) {
  const onResult = vi.fn();
  render(<QuizCard question={question} knownRight={knownRight} onResult={onResult} />);
  return { user: userEvent.setup(), onResult };
}

const ORDER: QuizQuestion = {
  kind: 'order',
  id: 'o',
  prompt: 'From first to last.',
  items: ['One', 'Two', 'Three'],
  explanation: 'That is counting.',
};

it('scores an order, says how much is right and lets the learner repair it', async () => {
  const { user, onResult } = open(ORDER);
  expect(button('Check answer')).toBeDisabled();
  for (const name of ['One', 'Three', 'Two']) await user.click(button(name));
  await user.click(button('Check answer'));
  expect(onResult).toHaveBeenLastCalledWith('wrong');
  expect(screen.getByRole('status')).toHaveTextContent('The first one is right.');

  await user.click(button(/Three/));
  await user.click(button('Three'));
  await user.click(button('Check answer'));
  expect(onResult).toHaveBeenLastCalledWith('right');
  expect(screen.getByRole('status')).toHaveTextContent('That is counting.');
});

it('scores a tap on the drawing and names a wrong control', async () => {
  const { user, onResult } = open({
    kind: 'control',
    id: 'c',
    prompt: 'Tap the button that stops Deck A.',
    parts: ['A.cue'],
    explanation: 'CUE stops.',
  });
  button('SYNC on Deck A').focus();
  await user.keyboard('{Enter}');
  expect(onResult).toHaveBeenLastCalledWith('wrong');
  expect(screen.getByRole('status')).toHaveTextContent('That is SYNC on Deck A. Try again.');
  button('CUE on Deck A').focus();
  await user.keyboard('{Enter}');
  expect(onResult).toHaveBeenLastCalledWith('right');
});

it('shows the situation of a scenario, and can be tried again when it was right before', async () => {
  const { user, onResult } = open(
    {
      kind: 'scenario',
      id: 's',
      situation: 'The meter is red.',
      prompt: 'What do you do?',
      options: ['Turn down', 'Turn up'],
      answer: 0,
      explanation: 'Less is cleaner.',
    },
    true,
  );
  expect(screen.getByRole('group', { name: /The meter is red/ })).toBeInTheDocument();
  expect(screen.getByRole('radio', { name: 'Turn down' })).toBeChecked();
  await user.click(button('Try it again'));
  expect(screen.getByRole('radio', { name: 'Turn down' })).not.toBeChecked();
  await user.click(screen.getByRole('radio', { name: 'Turn up' }));
  await user.click(button('Check answer'));
  expect(onResult).toHaveBeenCalledExactlyOnceWith('wrong');
});

it('reviews wrong answers first, then new questions from finished lessons', () => {
  const same = <T,>(items: readonly T[]) => [...items];
  const [first] = LESSON_CONTENT;
  const lastLesson = LESSON_CONTENT.at(-1);
  if (!first?.quiz[0] || !lastLesson?.quiz[0]) throw new Error('No questions.');
  const items = reviewQuestions(
    {
      completedLessonIds: [first.lessonId],
      answers: { [lastLesson.quiz[0].id]: 'wrong', [first.quiz[0].id]: 'right' },
    },
    same,
  ).map(({ question }) => question.id);
  expect(items).toHaveLength(1 + first.quiz.length);
  expect(items[0]).toBe(lastLesson.quiz[0].id);
  expect(items.at(-1)).toBe(first.quiz[0].id);
  expect(reviewQuestions(EMPTY_PROGRESS, same)).toHaveLength(REVIEW_LENGTH);
});
