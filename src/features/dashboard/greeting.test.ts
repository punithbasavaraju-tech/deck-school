import { expect, it } from 'vitest';
import { greetingFor } from './greeting';

it.each([
  [4, 'Good evening'],
  [5, 'Good morning'],
  [12, 'Good afternoon'],
  [17, 'Good evening'],
])('at hour %i says "%s"', (hour, greeting) => {
  expect(greetingFor(hour)).toBe(greeting);
});
