import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router';
import { describe, expect, it, vi } from 'vitest';
import { AppRoutes } from '../../app/AppRoutes';
import { LESSONS } from '../../content/modules';
import { LibraryProvider } from '../practice-library/LibraryProvider';
import { EMPTY_PROGRESS, type UserProgress } from '../progress/progress';
import { ProgressProvider } from '../progress/ProgressProvider';

function renderLesson(id: string, saved: UserProgress = EMPTY_PROGRESS) {
  const save = vi.fn<(progress: UserProgress) => boolean>(() => true);
  render(
    <MemoryRouter initialEntries={[`/lesson/${id}`]}>
      <ProgressProvider storage={{ load: () => saved, save }}>
        <LibraryProvider
          storage={{ load: () => Promise.resolve([]), save: () => Promise.resolve() }}
        >
          <AppRoutes />
        </LibraryProvider>
      </ProgressProvider>
    </MemoryRouter>,
  );
  return { user: userEvent.setup(), save };
}

const main = () => within(screen.getByRole('main'));
const finishButton = () => main().getByRole('button', { name: 'Mark lesson complete' });

async function tickAll(user: ReturnType<typeof userEvent.setup>) {
  for (const box of main().getAllByRole('checkbox')) await user.click(box);
}

describe('lesson page', () => {
  it('walks through the seven steps in order', () => {
    renderLesson('lesson-1-1');
    expect(
      main()
        .getAllByRole('heading', { level: 2 })
        .map((heading) => heading.textContent),
    ).toEqual([
      'Step 1 Learn the idea',
      'Step 2 Find it on your controller',
      'Step 3 Find it in DJUCED',
      'Step 4 Hear and see how it is done',
      'Step 5 Practise',
      'Step 6 Check what you know',
      'Step 7 Finish the lesson',
    ]);
  });

  it('lets a learner retry a question until it is right', async () => {
    const { user } = renderLesson('lesson-1-1');
    const quiz = within(
      main()
        .getByRole('group', { name: 'Where does the music actually play from?' })
        .closest('form')?.parentElement as HTMLElement,
    );
    const check = quiz.getByRole('button', { name: 'Check answer' });
    expect(check).toBeDisabled();

    await user.click(quiz.getByRole('radio', { name: 'The controller' }));
    await user.click(check);
    expect(quiz.getByRole('status')).toHaveTextContent('Not quite.');

    await user.click(quiz.getByRole('radio', { name: 'DJUCED on your laptop' }));
    expect(quiz.getByRole('status')).toBeEmptyDOMElement();
    await user.click(check);
    expect(quiz.getByRole('status')).toHaveTextContent('Correct.');
  });

  it('does not complete until every item is ticked', async () => {
    const { user, save } = renderLesson('lesson-1-1');
    await user.click(finishButton());
    expect(main().getByText(/Tick every item first/)).toBeInTheDocument();
    expect(save).not.toHaveBeenCalledWith(
      expect.objectContaining({ completedLessonIds: ['lesson-1-1'] }),
    );
  });

  it('saves the completed lesson, moves focus and leads to a fresh next lesson', async () => {
    const { user, save } = renderLesson('lesson-1-1');
    await tickAll(user);
    await user.click(finishButton());

    expect(save).toHaveBeenLastCalledWith(
      expect.objectContaining({ completedLessonIds: ['lesson-1-1'] }),
    );
    const heading = main().getByRole('heading', { name: 'Lesson complete' });
    expect(heading.parentElement).toHaveFocus();

    await user.click(main().getByRole('link', { name: 'Next: 1.2 Deck A and Deck B' }));
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Deck A and Deck B');
    for (const box of main().getAllByRole('checkbox')) expect(box).not.toBeChecked();
  });

  it('remembers ticks and right answers from an earlier visit', () => {
    renderLesson('lesson-1-1', {
      completedLessonIds: [],
      ticks: ['lesson-1-1:1'],
      answers: { 'q-1-1-a': 'right', 'q-1-1-b': 'wrong' },
    });
    const [first, second] = main().getAllByRole('checkbox');
    expect(first).not.toBeChecked();
    expect(second).toBeChecked();
    expect(main().getByText('1 of 3 right.')).toBeInTheDocument();
    expect(main().getByRole('radio', { name: 'DJUCED on your laptop' })).toBeChecked();
    expect(main().getAllByText('Correct.')).toHaveLength(1);
  });

  it('celebrates the end of a module and points to the next one', async () => {
    const { user } = renderLesson('lesson-1-6', {
      completedLessonIds: LESSONS.slice(0, 5).map((lesson) => lesson.id),
    });
    await tickAll(user);
    await user.click(finishButton());
    expect(main().getByText(/You have finished module 1/)).toBeInTheDocument();
    expect(main().getByRole('link', { name: /Next: 2.1/ })).toBeInTheDocument();
  });

  it('keeps questions available in a completed lesson', () => {
    renderLesson('lesson-1-1', { completedLessonIds: ['lesson-1-1'] });
    expect(main().getByRole('heading', { name: 'Lesson complete' })).toBeInTheDocument();
    expect(main().getAllByRole('radio').length).toBeGreaterThan(0);
  });

  it('shows each step with a picture of the control to use', async () => {
    const { user } = renderLesson('lesson-7-1');
    const step = main().getByRole('region', { name: /see how it is done/ });
    expect(within(step).getByText(/Step 1 of/)).toBeInTheDocument();
    expect(within(step).getByRole('img', { name: /Drawing of/ })).toBeInTheDocument();
    await user.click(within(step).getByRole('button', { name: 'Next' }));
    expect(within(step).getByText(/Step 2 of/)).toBeInTheDocument();
  });

  it('lets a learner find a control with the keyboard', async () => {
    const { user } = renderLesson('lesson-7-2');
    const step = main().getByRole('region', { name: /Find it on your controller/ });
    expect(within(step).getByText(/Find it: 1 of/)).toHaveTextContent(/Find it: 1 of/);
    await user.click(within(step).getByRole('button', { name: 'Mixer' }));
    within(within(step).getByRole('group', { name: /Drawing of Mixer/ }))
      .getByRole('button', { name: /crossfader/i })
      .focus();
    await user.keyboard('{Enter}');
    expect(within(step).getByText('Yes, that is it.')).toBeInTheDocument();
  });

  it('checks the order in an ordering exercise', async () => {
    const { user } = renderLesson('lesson-1-1');
    const step = main().getByRole('region', { name: /Practise/ });
    for (const name of [
      /DJUCED plays the file/,
      /USB cable/,
      /The controller/,
      /Speaker cable/,
      /Your speakers/,
    ]) {
      await user.click(within(step).getByRole('button', { name }));
    }
    expect(within(step).getByText(/That is the path/)).toBeInTheDocument();
  });
});
