import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import { describe, expect, it } from 'vitest';
import { LibraryStatus } from './LibraryStatus';

describe('LibraryStatus', () => {
  it.each([
    [0, '0 of 4 tracks', 4],
    [2, '2 of 4 tracks', 2],
    [4, '4 of 4 tracks', 0],
    [5, '4 of 4 tracks', 0],
  ])('always shows four slots when given %i tracks', (count, summary, empty) => {
    const tracks = Array.from({ length: count }, (_, index) => ({
      id: String(index),
      displayName: `Track ${String(index + 1)}`,
    }));
    render(<LibraryStatus tracks={tracks} />, { wrapper: MemoryRouter });

    expect(screen.getAllByRole('listitem')).toHaveLength(4);
    expect(screen.getByText(summary)).toBeInTheDocument();
    expect(screen.queryAllByText('Empty slot')).toHaveLength(empty);
  });
});
