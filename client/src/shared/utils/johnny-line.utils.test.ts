import { describe, expect, test } from 'vitest';
import { JOHNNY_LINES, type JohnnyContext } from '../data/johnny-lines.data';
import { pickJohnnyLine } from './johnny-line.utils';

describe('pickJohnnyLine', () => {
  test('always picks the same line for the same seed', () => {
    expect(pickJohnnyLine('emptyCart', 'visit-1')).toBe(pickJohnnyLine('emptyCart', 'visit-1'));
  });

  test('picks a line of the requested context', () => {
    const contexts = Object.keys(JOHNNY_LINES) as JohnnyContext[];

    for (const context of contexts) {
      expect(JOHNNY_LINES[context]).toContain(pickJohnnyLine(context, 'visit-2'));
    }
  });

  test('varies between visits', () => {
    const seeds = Array.from({ length: 20 }, (_, index) => `visit-${index}`);
    const pickedLines = new Set(seeds.map((seed) => pickJohnnyLine('login', seed)));

    expect(pickedLines.size).toBeGreaterThan(1);
  });
});
