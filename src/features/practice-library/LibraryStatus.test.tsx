import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import { describe, expect, it } from 'vitest';
import { toSlots } from './library';
import { LibraryStatus } from './LibraryStatus';

describe('LibraryStatus', () => {
  it.each([
    [[], '4 of 4 tracks', 0],
    [['empty', undefined, 'empty'] as const, '2 of 4 tracks', 2],
    [['empty', 'empty', 'empty', 'empty', 'empty'] as const, '0 of 4 tracks', 4],
  ])('always shows four slots, with %j saved', (saved, summary, empty) => {
    render(<LibraryStatus slots={toSlots(saved)} />, { wrapper: MemoryRouter });
    expect(screen.getAllByRole('listitem')).toHaveLength(4);
    expect(screen.getByText(summary)).toBeInTheDocument();
    expect(screen.queryAllByText('Empty slot')).toHaveLength(empty);
  });
});
