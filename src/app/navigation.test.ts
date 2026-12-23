import { describe, expect, it } from 'vitest';
import { isNavItemActive, NAV_ITEMS, pageOf } from './navigation';

function activeIds(pathname: string) {
  return NAV_ITEMS.filter((item) => isNavItemActive(item, pathname)).map((item) => item.id);
}

describe('isNavItemActive', () => {
  it.each([
    ['/', 'home'],
    ['/learn', 'learn'],
    ['/learn/module-06', 'learn'],
    ['/lesson/6-1', 'learn'],
    ['/controller/play', 'controller'],
    ['/practice', 'practice'],
    ['/practice-library', 'practice-library'],
  ])('marks only the right section for %s', (pathname, id) => {
    expect(activeIds(pathname)).toEqual([id]);
  });

  it('marks nothing for an unknown address', () => {
    expect(activeIds('/nowhere')).toEqual([]);
  });
});

it('treats the whole controller guide as one page, and nothing else', () => {
  expect(pageOf('/controller/play')).toBe('/controller');
  expect(pageOf('/lesson/lesson-1-1')).toBe('/lesson/lesson-1-1');
});
