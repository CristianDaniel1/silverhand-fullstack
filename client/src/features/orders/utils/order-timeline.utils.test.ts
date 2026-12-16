import { describe, expect, test } from 'vitest';
import { timelineStates } from './order-timeline.utils';

describe('timelineStates', () => {
  test('marks the steps before the status as done and the status as current', () => {
    expect(timelineStates('PENDING_PAYMENT', false)).toEqual([
      'current',
      'upcoming',
      'upcoming',
      'upcoming',
    ]);
    expect(timelineStates('SHIPPED', true)).toEqual(['done', 'done', 'current', 'upcoming']);
  });

  test('keeps what a canceled or refunded order reached', () => {
    expect(timelineStates('CANCELED', false)).toEqual(['done', 'upcoming', 'upcoming', 'upcoming']);
    expect(timelineStates('REFUNDED', true)).toEqual(['done', 'done', 'upcoming', 'upcoming']);
  });
});
