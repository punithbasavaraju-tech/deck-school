import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router';
import { expect, it, vi } from 'vitest';
import { AppRoutes } from '../../app/AppRoutes';
import { LESSONS } from '../../content/modules';
import { LibraryProvider } from '../practice-library/LibraryProvider';
import type { TrackStorage } from '../practice-library/trackStorage';
import type { OwnTrack } from '../practice-library/types';
import { EMPTY_PROGRESS, type UserProgress } from '../progress/progress';
import { ProgressProvider } from '../progress/ProgressProvider';
import { suggestSession } from './suggestSession';

function open(path: string, saved: UserProgress = EMPTY_PROGRESS, library?: TrackStorage) {
  const save = vi.fn<(progress: UserProgress) => boolean>(() => true);
  const tracks = library ?? { load: () => Promise.resolve([]), save: () => Promise.resolve() };
  render(
    <MemoryRouter initialEntries={[path]}>
      <ProgressProvider storage={{ load: () => saved, save }}>
        <LibraryProvider storage={tracks}>
          <AppRoutes />
        </LibraryProvider>
      </ProgressProvider>
    </MemoryRouter>,
  );
  return { user: userEvent.setup(), save, last: () => save.mock.lastCall?.[0] };
}

const button = (name: string | RegExp) => screen.getByRole('button', { name });

it('suggests the session practised least among the modules that were begun', () => {
  const module1 = LESSONS.slice(0, 6).map(({ id }) => id);
  const done = (timesDone: number) => ({ timesDone, lastDoneAt: '' });
  expect(suggestSession(EMPTY_PROGRESS)?.id).toBe('session-hands');
  expect(suggestSession({ completedLessonIds: module1 })?.id).toBe('session-load');
  expect(
    suggestSession({
      completedLessonIds: module1,
      sessions: { 'session-hands': done(1), 'session-load': done(2) },
    })?.id,
  ).toBe('session-hands');
});

it('saves what a learner reached in a session, and offers it again', async () => {
  const { user, last } = open('/practice/session-bass-swap');
  expect(await screen.findByRole('heading', { name: 'Your two tracks' })).toBeInTheDocument();
  const [first, second] = screen.getAllByRole('checkbox');
  if (!first || !second) throw new Error('No results to tick.');
  await user.click(first);
  await user.click(second);
  expect(last()?.ticks).toEqual(['session-bass-swap:0', 'session-bass-swap:1']);
  await user.click(button('Finish the session'));
  expect(screen.getByText(/You reached 2 of 3 results/)).toBeInTheDocument();
  expect(last()?.sessions?.['session-bass-swap']?.timesDone).toBe(1);

  await user.click(button('Do it again'));
  for (const box of screen.getAllByRole('checkbox')) expect(box).not.toBeChecked();
});

it('ends a quick quiz with a score and the lessons to look at', async () => {
  const { user } = open('/practice/quick-quiz');
  for (let count = 0; count < 6; count += 1) await user.click(button('Skip'));
  expect(screen.getByText('0 of 6 right the first time')).toBeInTheDocument();
  expect(screen.getByRole('link', { name: /Lesson 1\.1/ })).toBeInTheDocument();
  await user.click(button('Another round'));
  expect(screen.getByText('Question 1 of 6')).toBeInTheDocument();
});

it('deletes progress only after asking', async () => {
  const { user, last } = open('/settings', { completedLessonIds: ['lesson-1-1'] });
  await user.click(button('Delete my progress'));
  await user.click(button('Cancel'));
  expect(last()).toBeUndefined();
  await user.click(button('Delete my progress'));
  await user.click(button('Delete it'));
  expect(last()).toEqual(EMPTY_PROGRESS);
  expect(screen.getByText('0 of 79')).toBeInTheDocument();
});

it('loads progress from another device, and refuses half a code', async () => {
  const { user, last } = open('/settings', { completedLessonIds: ['lesson-1-1'] });
  const paste = screen.getByRole('textbox', { name: 'Code from your other device' });
  const code = 'DECKSCHOOL1:{"completedLessonIds":["lesson-1-1","lesson-1-2"]}';
  await user.click(paste);
  await user.paste(code.slice(0, -4));
  await user.click(button('Check the code'));
  expect(screen.getByText(/not a complete progress code/)).toBeInTheDocument();

  await user.clear(paste);
  await user.paste(code);
  await user.click(button('Check the code'));
  expect(screen.getByText(/2 completed lessons. It replaces the 1/)).toBeInTheDocument();
  await user.click(button('Replace my progress'));
  expect(last()?.completedLessonIds).toEqual(['lesson-1-1', 'lesson-1-2']);
});

it('copies the code, or says how to copy it by hand', async () => {
  const { user } = open('/settings', { completedLessonIds: ['lesson-1-1'] });
  const write = vi.spyOn(navigator.clipboard, 'writeText').mockResolvedValueOnce();
  await user.click(button('Copy the code'));
  expect(write).toHaveBeenCalledWith('DECKSCHOOL1:{"completedLessonIds":["lesson-1-1"]}');
  expect(await screen.findByText(/^Copied/)).toBeInTheDocument();
  write.mockRejectedValueOnce(new Error('no'));
  await user.click(button('Copy the code'));
  expect(await screen.findByText(/copy it by hand/)).toBeInTheDocument();
});

it('removes the learner’s songs from the library', async () => {
  const save = vi.fn<TrackStorage['save']>(() => Promise.resolve());
  const song = { displayName: 'Mine', file: new Blob(), peaks: [] } as unknown as OwnTrack;
  const { user } = open('/settings', EMPTY_PROGRESS, {
    load: () => Promise.resolve([undefined, song, 'empty', song]),
    save,
  });
  await user.click(await screen.findByRole('button', { name: 'Remove my songs' }));
  await user.click(button('Remove them'));
  await waitFor(() => {
    expect(save.mock.calls).toEqual([
      [1, undefined],
      [3, undefined],
    ]);
  });
  expect(screen.queryByRole('button', { name: 'Remove my songs' })).not.toBeInTheDocument();
});
