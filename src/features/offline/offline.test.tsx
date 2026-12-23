import { act, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, expect, it, vi } from 'vitest';
import { COURSE_TRACKS } from '../../content/tracks';
import { applyUpdate, offerUpdate, useUpdateReady } from './appUpdate';
import { OfflineMusic } from './OfflineMusic';

afterEach(() => {
  vi.unstubAllGlobals();
});

function fakeCache(addAll: (urls: string[]) => Promise<void>, saved = new Set<string>()) {
  const cache = { match: (url: string) => Promise.resolve(saved.has(url) || undefined), addAll };
  vi.stubGlobal('caches', { open: () => Promise.resolve(cache) });
}

it('saves only the tracks that are missing', async () => {
  const [first, ...rest] = COURSE_TRACKS.map(({ url }) => url);
  const addAll = vi.fn(() => Promise.resolve());
  fakeCache(addAll, new Set(first ? [first] : []));
  render(<OfflineMusic />);
  await userEvent.click(await screen.findByRole('button', { name: /Save the music/ }));
  expect(addAll).toHaveBeenCalledExactlyOnceWith(rest);
  expect(await screen.findByText(/are saved on this device/)).toBeInTheDocument();
});

it('explains a failed save and lets the learner try again', async () => {
  fakeCache(() => Promise.reject(new Error('offline')));
  render(<OfflineMusic />);
  await userEvent.click(await screen.findByRole('button', { name: /Save the music/ }));
  expect(await screen.findByText(/could not be saved/)).toBeInTheDocument();
  expect(screen.getByRole('button', { name: /Save the music/ })).toBeEnabled();
});

it('switches to a new version only when asked', () => {
  const Ready = () => <p>{useUpdateReady() ? 'ready' : 'current'}</p>;
  render(<Ready />);
  expect(screen.getByText('current')).toBeInTheDocument();
  const postMessage = vi.fn();
  act(() => {
    offerUpdate({ postMessage } as unknown as ServiceWorker);
  });
  expect(screen.getByText('ready')).toBeInTheDocument();
  expect(postMessage).not.toHaveBeenCalled();

  vi.stubGlobal('navigator', { serviceWorker: new EventTarget() });
  applyUpdate();
  expect(postMessage).toHaveBeenCalledExactlyOnceWith('update');
});
