import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router';
import { describe, expect, it } from 'vitest';
import { LESSONS } from '../content/modules';
import { LibraryProvider } from '../features/practice-library/LibraryProvider';
import { EMPTY_PROGRESS, type UserProgress } from '../features/progress/progress';
import { ProgressProvider } from '../features/progress/ProgressProvider';
import { AppRoutes } from './AppRoutes';

function renderAt(path: string, saved: UserProgress = EMPTY_PROGRESS, canSave = true) {
  const storage = { load: () => saved, save: () => canSave };
  render(
    <MemoryRouter initialEntries={[path]}>
      <ProgressProvider storage={storage}>
        <LibraryProvider
          storage={{ load: () => Promise.resolve([]), save: () => Promise.resolve() }}
        >
          <AppRoutes />
        </LibraryProvider>
      </ProgressProvider>
    </MemoryRouter>,
  );
  return userEvent.setup();
}

const pageHeading = () => screen.getByRole('heading', { level: 1 });

describe('routes', () => {
  it.each([
    ['/learn', 'Learning path'],
    ['/learn/module-01', 'Know Your Equipment'],
    ['/lesson/lesson-1-1', 'What a DJ controller does'],
    ['/learn/module-13', 'Page not found'],
    ['/lesson/lesson-1-99', 'Page not found'],
    ['/controller', 'Controller guide'],
    ['/controller/deck-a-play', 'Page not found'],
    ['/practice-library', 'Practice library'],
    ['/practice', 'Practice sessions'],
    ['/practice/session-bass-swap', 'The bass swap'],
    ['/practice/quick-quiz', 'Quick quiz'],
    ['/practice/session-none', 'Page not found'],
    ['/glossary', 'Glossary'],
    ['/settings', 'Settings'],
    ['/nowhere', 'Page not found'],
  ])('%s shows "%s"', (path, title) => {
    renderAt(path);
    expect(pageHeading()).toHaveTextContent(title);
    expect(document.title).toBe(`${title} · DECK SCHOOL`);
  });
});

describe('dashboard', () => {
  const main = () => within(screen.getByRole('main'));
  const moduleCards = () => main().getAllByRole('article');

  it('gives a new learner one clear first step', () => {
    renderAt('/');
    expect(document.title).toBe('Dashboard · DECK SCHOOL');
    expect(main().getByRole('link', { name: 'Start first lesson' })).toHaveAttribute(
      'href',
      '/lesson/lesson-1-1',
    );
    expect(main().getByRole('progressbar')).toHaveAttribute('aria-valuenow', '0');
  });

  it('lists all 12 modules in order with a status in words', () => {
    renderAt('/');
    const cards = moduleCards();
    expect(cards).toHaveLength(12);
    expect(cards[0]).toHaveTextContent(/Know Your Equipment.*Ready to start/);
    expect(cards[1]).toHaveTextContent(/DJUCED Fundamentals.*Best after module 1/);
    expect(cards[11]).toHaveTextContent(/Build and Perform a DJ Set.*Best after module 11/);
  });

  it('shows a returning learner where they are and what follows', () => {
    renderAt('/', {
      completedLessonIds: LESSONS.slice(0, 7).map((lesson) => lesson.id),
      currentLessonId: 'lesson-2-2',
    });
    expect(
      main().getByRole('heading', { name: 'Load a track to Deck A and Deck B' }),
    ).toBeInTheDocument();
    expect(main().getByText('After that: 2.3 Waveforms and track position')).toBeInTheDocument();
    expect(main().getByText('7 of 79 lessons complete')).toBeInTheDocument();
    expect(moduleCards()[0]).toHaveTextContent('Completed');
    expect(moduleCards()[1]).toHaveTextContent('In progress');
  });

  it('congratulates a learner who has finished everything', () => {
    renderAt('/', { completedLessonIds: LESSONS.map((lesson) => lesson.id) });
    expect(
      main().getByRole('heading', { name: 'You finished all 12 modules' }),
    ).toBeInTheDocument();
    expect(main().getByRole('progressbar')).toHaveAttribute('aria-valuenow', '100');
  });

  it('remembers an opened lesson as the place to continue', async () => {
    const user = renderAt('/learn/module-03');
    await user.click(main().getByRole('link', { name: /Counting/ }));
    await user.click(
      within(screen.getByRole('navigation', { name: 'Main' })).getByRole('link', {
        name: /Dashboard/,
      }),
    );
    expect(main().getByRole('link', { name: 'Go to lesson' })).toHaveAttribute(
      'href',
      '/lesson/lesson-3-2',
    );
  });

  it('warns when the browser refuses to save', async () => {
    const user = renderAt('/lesson/lesson-1-1', EMPTY_PROGRESS, false);
    await user.click(
      within(screen.getByRole('navigation', { name: 'Main' })).getByRole('link', {
        name: /Dashboard/,
      }),
    );
    expect(main().getByRole('status')).toHaveTextContent('not letting DECK SCHOOL save');
  });

  it('states the target setup, the track limit and what the app cannot do', () => {
    renderAt('/');
    const main = within(screen.getByRole('main'));
    expect(main.getByText('Hercules DJControl Inpulse 300 MK2')).toBeInTheDocument();
    expect(main.getByText('DJUCED Free Edition')).toBeInTheDocument();
    expect(main.getByText('Up to 4 at a time')).toBeInTheDocument();
    expect(main.getByText(/does not control DJUCED or read your controller/)).toBeInTheDocument();
  });
});

describe('navigation', () => {
  it('opens a page, marks it as current and moves focus to it', async () => {
    const user = renderAt('/');
    const nav = within(screen.getByRole('navigation', { name: 'Main' }));
    await user.click(nav.getByRole('link', { name: /Glossary/ }));

    expect(pageHeading()).toHaveTextContent('Glossary');
    expect(nav.getByRole('link', { current: 'page' })).toHaveTextContent('Glossary');
    expect(screen.getByRole('main')).toHaveFocus();
  });

  it('skips past the navigation without changing the page', async () => {
    const user = renderAt('/learn');
    await user.tab();
    expect(screen.getByRole('link', { name: 'Skip to main content' })).toHaveFocus();
    await user.keyboard('{Enter}');

    expect(screen.getByRole('main')).toHaveFocus();
    expect(pageHeading()).toHaveTextContent('Learning path');
  });

  it('reaches the remaining pages through More and closes the menu afterwards', async () => {
    const user = renderAt('/');
    const nav = within(screen.getByRole('navigation', { name: 'Phone' }));
    const more = nav.getByRole('button', { name: 'More' });
    expect(nav.queryByRole('link', { name: 'Settings' })).not.toBeInTheDocument();

    await user.click(more);
    expect(more).toHaveAttribute('aria-expanded', 'true');
    await user.click(nav.getByRole('link', { name: 'Settings' }));

    expect(pageHeading()).toHaveTextContent('Settings');
    expect(more).toHaveAttribute('aria-expanded', 'false');
  });

  it('closes the More menu with Escape and returns focus to the button', async () => {
    const user = renderAt('/');
    const more = screen.getByRole('button', { name: 'More' });
    await user.click(more);
    await user.tab();
    await user.keyboard('{Escape}');

    expect(more).toHaveAttribute('aria-expanded', 'false');
    expect(more).toHaveFocus();
  });
});
