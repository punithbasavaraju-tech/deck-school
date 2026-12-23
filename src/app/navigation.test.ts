import { describe, expect, it } from 'vitest';
import { isNavItemActive, NAV_ITEMS } from './navigation';

function activeIds(pathname: string) {
  return NAV_ITEMS.filter((item) => isNavItemActive(item, pathname)).map((item) => item.id);
}

describe('isNavItemActive', () => {
  it.each([
    ['/', 'home'],
    ['/learn', 'learn'],
    ['/learn/module-06', 'learn'],
    ['/lesson/6-1', 'learn'],
    ['/controller/deck-a-play', 'controller'],
    ['/practice', 'practice'],
    ['/practice-library', 'practice-library'],
  ])('marks only the right section for %s', (pathname, id) => {
    expect(activeIds(pathname)).toEqual([id]);
  });

  it('marks nothing for an unknown address', () => {
    expect(activeIds('/nowhere')).toEqual([]);
  });
});
