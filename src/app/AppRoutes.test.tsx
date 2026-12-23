import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router';
import { describe, expect, it } from 'vitest';
import { AppRoutes } from './AppRoutes';

function renderAt(path: string) {
  render(
    <MemoryRouter initialEntries={[path]}>
      <AppRoutes />
    </MemoryRouter>,
  );
  return userEvent.setup();
}

const pageHeading = () => screen.getByRole('heading', { level: 1 });

describe('routes', () => {
  it.each([
    ['/', 'Learn to DJ. One skill at a time.'],
    ['/learn', 'Learning path'],
    ['/learn/module-01', 'Module'],
    ['/lesson/1-1', 'Lesson'],
    ['/controller', 'Controller guide'],
    ['/controller/deck-a-play', 'Controller guide'],
    ['/practice-library', 'Practice library'],
    ['/practice', 'Practice sessions'],
    ['/glossary', 'Glossary'],
    ['/settings', 'Settings'],
    ['/nowhere', 'Page not found'],
  ])('%s shows "%s"', (path, title) => {
    renderAt(path);
    expect(pageHeading()).toHaveTextContent(title);
    expect(document.title).toBe(`${title} · DECK SCHOOL`);
  });
});

describe('home page', () => {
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
