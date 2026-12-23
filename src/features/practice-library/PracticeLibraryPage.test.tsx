import { render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router';
import { beforeEach, expect, it, vi } from 'vitest';
import { LibraryProvider } from './LibraryProvider';
import { PracticeLibraryPage } from './PracticeLibraryPage';
import { readAudioFile } from './readAudioFile';
import type { TrackStorage } from './trackStorage';
import type { SavedSlot } from './types';

vi.mock('./readAudioFile');

beforeEach(() => {
  localStorage.clear();
  URL.createObjectURL = vi.fn(() => 'blob:test');
  URL.revokeObjectURL = vi.fn();
  HTMLMediaElement.prototype.pause = vi.fn();
  vi.mocked(readAudioFile).mockImplementation((file) =>
    Promise.resolve({
      ok: true,
      track: {
        id: file.name,
        file,
        fileName: file.name,
        displayName: file.name.replace('.mp3', ''),
        addedAt: '',
        peaks: [],
      },
    }),
  );
});

/** Keeps slots like the browser does, so that a second visit can read them. */
function memoryStorage(saved: (SavedSlot | undefined)[] = []) {
  const save = vi.fn<TrackStorage['save']>((index, slot) => {
    saved[index] = slot;
    return Promise.resolve();
  });
  return { saved, save, load: () => Promise.resolve([...saved]) };
}

async function open(storage: TrackStorage = memoryStorage()) {
  const { unmount } = render(
    <MemoryRouter>
      <LibraryProvider storage={storage}>
        <PracticeLibraryPage />
      </LibraryProvider>
    </MemoryRouter>,
  );
  await screen.findByText(/^Slot 1 of 4/);
  return { user: userEvent.setup(), unmount };
}

const slots = () =>
  screen.getAllByText(/^Slot \d of 4/).map((label) => label.closest('li') as HTMLElement);
const titles = () => slots().map((slot) => within(slot).getByRole('heading').textContent);
const button = (name: string) => screen.getByRole('button', { name });
const song = (name: string) => new File(['x'], `${name}.mp3`, { type: 'audio/mpeg' });

it('blocks a fifth track before anything is read or saved', async () => {
  const storage = memoryStorage();
  const { user } = await open(storage);
  await user.click(button('Add a track'));
  expect(
    screen.getByText(
      'Your practice library is limited to four tracks. Remove or replace a track before adding another.',
    ),
  ).toBeInTheDocument();
  await user.upload(screen.getByTestId('track-file'), song('Fifth'));
  expect(readAudioFile).not.toHaveBeenCalled();
  expect(storage.save).not.toHaveBeenCalled();
  expect(titles()).toEqual(['Soft Morning', 'Side Street', 'Night Bus', 'Main Room']);
});

it('replaces a track in its own slot, and shows it again on the next visit', async () => {
  const storage = memoryStorage();
  const { user, unmount } = await open(storage);
  await user.click(button('Replace Night Bus'));
  await user.upload(screen.getByTestId('track-file'), song('Mine'));
  await waitFor(() => {
    expect(titles()).toEqual(['Soft Morning', 'Side Street', 'Mine', 'Main Room']);
  });

  await user.type(screen.getByRole('spinbutton', { name: 'BPM' }), '125.5');
  await user.selectOptions(screen.getByRole('combobox', { name: 'Energy' }), '3');
  await user.click(button('Save'));
  expect(screen.getByText('125.5 BPM')).toBeInTheDocument();

  unmount();
  await open(storage);
  expect(titles()[2]).toBe('Mine');
  expect(screen.getByText('125.5 BPM')).toBeInTheDocument();
});

it('removes a track after asking, fills the empty slot and can bring the course track back', async () => {
  const storage = memoryStorage();
  const { user } = await open(storage);
  await user.click(button('Remove Side Street'));
  await user.click(button('Keep it'));
  expect(titles()[1]).toBe('Side Street');
  await user.click(button('Remove Side Street'));
  await user.click(button('Remove'));
  expect(titles()[1]).toBe('Empty slot');

  await user.click(button('Add a track'));
  await user.upload(screen.getByTestId('track-file'), song('Mine'));
  await waitFor(() => {
    expect(titles()[1]).toBe('Mine');
  });
  await user.click(button('Close'));
  await user.click(button('Remove Mine'));
  await user.click(button('Remove'));
  await user.click(button('Put Side Street back'));
  expect(titles()[1]).toBe('Side Street');
  expect(storage.saved[1]).toBeUndefined();
});

it('explains a file that does not work beside its slot, and keeps the old track', async () => {
  vi.mocked(readAudioFile).mockResolvedValueOnce({ ok: false, message: 'Cannot play it.' });
  const { user } = await open();
  await user.click(button('Replace Main Room'));
  await user.upload(screen.getByTestId('track-file'), song('Broken'));
  expect(await within(slots()[3] as HTMLElement).findByText('Cannot play it.')).toBeInTheDocument();
  expect(titles()[3]).toBe('Main Room');
});

it('keeps a track for this visit when the browser refuses to save it', async () => {
  const { user } = await open({
    load: () => Promise.resolve([]),
    save: () => Promise.reject(new Error('full')),
  });
  await user.click(button('Replace Main Room'));
  await user.upload(screen.getByTestId('track-file'), song('Mine'));
  expect(await screen.findByRole('alert')).toHaveTextContent(/works until you close this page/);
  expect(titles()[3]).toBe('Mine');
});

it('shows the course tracks when saved tracks cannot be opened', async () => {
  await open({ load: () => Promise.reject(new Error('blocked')), save: () => Promise.resolve() });
  expect(screen.getByRole('alert')).toHaveTextContent(/would not open your saved tracks/);
  expect(titles()[0]).toBe('Soft Morning');
});

it('plans a mix of two tracks and swaps the decks', async () => {
  const { user } = await open();
  expect(screen.getByText(/That is 1.6% slower/)).toBeInTheDocument();
  await user.selectOptions(screen.getByRole('combobox', { name: 'Deck A' }), 'Side Street');
  expect(screen.getByRole('combobox', { name: 'Deck B' })).toHaveDisplayValue('Soft Morning');
  expect(screen.getByText(/That is 1.7% faster/)).toBeInTheDocument();
});
