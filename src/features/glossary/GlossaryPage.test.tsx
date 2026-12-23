import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { expect, it } from 'vitest';
import { GlossaryPage } from './GlossaryPage';

it('searches words and meanings, and explains an empty result', async () => {
  const user = userEvent.setup();
  render(<GlossaryPage />);
  const search = screen.getByRole('searchbox', { name: 'Search the glossary' });

  await user.type(search, ' BPM ');
  expect(screen.getByRole('status')).toHaveTextContent('1 word');
  expect(screen.getByRole('term')).toHaveTextContent('BPM');

  await user.clear(search);
  await user.type(search, 'zzz');
  expect(screen.getByRole('status')).toHaveTextContent('No words match "zzz"');
});
