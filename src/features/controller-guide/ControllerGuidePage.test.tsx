import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter, Route, Routes } from 'react-router';
import { beforeAll, expect, it, vi } from 'vitest';
import { ControllerGuidePage } from './ControllerGuidePage';

beforeAll(() => {
  Element.prototype.scrollIntoView = vi.fn();
});

function open(path = '/controller') {
  render(
    <MemoryRouter initialEntries={[path]}>
      <Routes>
        <Route path="controller/:controlId?" element={<ControllerGuidePage />} />
      </Routes>
    </MemoryRouter>,
  );
  return userEvent.setup();
}

const drawing = () => screen.getAllByRole('group', { name: /^Drawing of/ })[0] as HTMLElement;
const detail = (name: string) => within(screen.getByRole('region', { name }));

it('explains a control picked on the drawing with the keyboard', async () => {
  const user = open();
  expect(screen.getByRole('heading', { name: 'Nothing chosen yet' })).toBeInTheDocument();
  within(drawing()).getByRole('button', { name: 'Tempo fader on Deck A' }).focus();
  await user.keyboard('{Enter}');
  expect(detail('Tempo fader').getByText(/Up is slower and down is faster/)).toBeInTheDocument();
  expect(document.title).toBe('Tempo fader · DECK SCHOOL');
});

it('finds a control by an everyday word and links to its lessons', async () => {
  const user = open();
  const search = screen.getByRole('searchbox');
  await user.type(search, 'zzz');
  expect(screen.getByText(/Nothing matches "zzz"/)).toBeInTheDocument();
  await user.clear(search);
  await user.type(search, 'bass{Enter}');
  const region = screen.getByRole('region', { name: 'HIGH, MID and LOW (EQ)' });
  expect(region).toHaveFocus();
  expect(within(region).getByRole('link', { name: /Lesson 8\.1/ })).toHaveAttribute(
    'href',
    '/lesson/lesson-8-1',
  );
  expect(search).toHaveValue('');
  expect(drawing()).toHaveAccessibleName(/^Drawing of Mixer/);
});

it('opens a control from its address and moves between the pad modes', async () => {
  const user = open('/controller/pads');
  await user.click(detail('Pads and mode buttons').getByRole('button', { name: /Beat Jump/ }));
  expect(
    detail('Pad mode 8: Beat Jump').getByText('Hold SHIFT and press SAMPLER. The button flashes.'),
  ).toBeInTheDocument();
});
