import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Link, MemoryRouter, Route, Routes } from 'react-router';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { EMPTY_PROGRESS } from '../../features/progress/progress';
import { ProgressProvider } from '../../features/progress/ProgressProvider';
import { AppShell } from '../layout/AppShell';

let shouldFail = true;

function FragilePage() {
  if (shouldFail) throw new Error('test failure');
  return <h1>Recovered</h1>;
}

function renderBrokenPage() {
  render(
    <MemoryRouter initialEntries={['/learn']}>
      <ProgressProvider storage={{ load: () => EMPTY_PROGRESS, save: () => true }}>
        <Routes>
          <Route element={<AppShell />}>
            <Route path="learn" element={<FragilePage />} />
            <Route path="*" element={<Link to="/learn">Working page</Link>} />
          </Route>
        </Routes>
      </ProgressProvider>
    </MemoryRouter>,
  );
  return userEvent.setup();
}

describe('page error boundary', () => {
  beforeEach(() => {
    shouldFail = true;
    vi.spyOn(console, 'error').mockImplementation(() => undefined);
  });

  it('explains the problem and keeps the navigation available', () => {
    renderBrokenPage();
    expect(screen.getByRole('alert')).toHaveTextContent('This page could not be shown');
    expect(screen.getByRole('navigation', { name: 'Main' })).toBeInTheDocument();
  });

  it('recovers when the learner tries again', async () => {
    const user = renderBrokenPage();
    shouldFail = false;
    await user.click(screen.getByRole('button', { name: 'Try again' }));
    expect(screen.getByRole('heading', { name: 'Recovered' })).toBeInTheDocument();
  });

  it('clears the error when the learner opens another page', async () => {
    const user = renderBrokenPage();
    await user.click(screen.getByRole('link', { name: 'Go to the dashboard' }));
    expect(screen.queryByRole('alert')).not.toBeInTheDocument();
    expect(screen.getByText('Working page')).toBeInTheDocument();
  });
});
