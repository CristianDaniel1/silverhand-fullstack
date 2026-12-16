import { describe, expect, test } from 'vitest';
import { activeFiltersOf } from './active-filters.utils';
import { catalogPath, instrumentIdFromLegacyParam } from './instrument-url.utils';

describe('catalog URL utils', () => {
  test('builds catalog links with the Portuguese param names', () => {
    expect(catalogPath()).toBe('/instrumentos');
    expect(catalogPath({ category: 'violao', sort: 'price_asc' })).toBe(
      '/instrumentos?categoria=violao&ordem=price_asc',
    );
  });

  test('reads the id of old product links', () => {
    expect(instrumentIdFromLegacyParam('guitarra-fender-stratocaster-42')).toBe(42);
    expect(instrumentIdFromLegacyParam('guitarra-sem-id')).toBeUndefined();
  });

  test('describes the active filters as chips', () => {
    const chips = activeFiltersOf({ category: 'guitarra', brand: 'Fender', maxPrice: 5000 });

    expect(chips.map((chip) => chip.key)).toEqual(['category', 'brand', 'maxPrice']);
    expect(chips[0]?.label).toBe('Guitarras');
    expect(chips[2]?.label).toMatch(/^Até R\$\s5\.000,00$/);
  });
});
