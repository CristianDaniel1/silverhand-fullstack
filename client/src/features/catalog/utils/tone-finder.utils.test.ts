import { describe, expect, test } from 'vitest';
import { catalogPath } from './instrument-url.utils';
import { toneFinderFilters } from './tone-finder.utils';

describe('toneFinderFilters', () => {
  test('turns the answers into a catalog link', () => {
    const filters = toneFinderFilters({
      instrument: 'guitarra',
      style: 'classico',
      level: 'comecando',
      budget: '2000-6000',
    });

    expect(filters).toEqual({
      category: 'guitarra',
      minPrice: 2000,
      maxPrice: 6000,
      sort: 'price_asc',
    });
    expect(catalogPath(filters)).toBe(
      '/instrumentos?categoria=guitarra&precoMin=2000&precoMax=6000&ordem=price_asc',
    );
  });

  test('suggests five strings to heavy bassists', () => {
    expect(
      toneFinderFilters({
        instrument: 'contrabaixo',
        style: 'pesado',
        level: 'palco',
        budget: 'acima-12000',
      }),
    ).toEqual({ category: 'contrabaixo', stringNum: 5, minPrice: 12000, sort: 'price_desc' });
  });
});
