import { describe, expect, test } from 'vitest';
import { ReviewEntity } from '../../src/domain/reviews/entities/review.entity.ts';
import type { ReviewProps } from '../../src/domain/reviews/interfaces/review-props.interface.ts';

const buildReview = (overrides: Partial<ReviewProps> = {}) =>
  new ReviewEntity({
    id: 1,
    instrumentId: 1,
    userId: 'user-1',
    authorName: 'Ana Carolina Souza',
    rating: 5,
    comment: null,
    createdAt: new Date('2026-01-01'),
    updatedAt: new Date('2026-01-01'),
    ...overrides,
  });

describe('ReviewEntity', () => {
  test('shows the first name and the initial of the last name', () => {
    expect(buildReview().authorDisplayName).toBe('Ana S.');
    expect(buildReview({ authorName: '  kerry   eurodyne ' }).authorDisplayName).toBe('kerry E.');
    expect(buildReview({ authorName: 'Johnny' }).authorDisplayName).toBe('Johnny');
  });

  test.each([1, 3, 5])('accepts %d stars', (rating) => {
    expect(() => ReviewEntity.assertValidRating(rating)).not.toThrow();
  });

  test.each([0, 6, 4.5, Number.NaN])('rejects %d stars', (rating) => {
    expect(() => ReviewEntity.assertValidRating(rating)).toThrow(/nota/);
  });
});
