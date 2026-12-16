import { act } from '@testing-library/react';
import { useLocation } from 'react-router';
import { describe, expect, test } from 'vitest';
import { renderHookWithProviders } from '@/shared/testing/render';
import { useCatalogParams } from './useCatalogParams';

const useCatalogParamsWithLocation = () => ({ ...useCatalogParams(), location: useLocation() });

describe('useCatalogParams', () => {
  test('reads every filter from the URL', () => {
    const { result } = renderHookWithProviders(useCatalogParamsWithLocation, {
      route:
        '/instrumentos?categoria=violao&cordas=6&marca=Fender&precoMin=1000&precoMax=5000&q=jazz&ordem=price_asc',
    });

    expect(result.current.filters).toEqual({
      category: 'violao',
      stringNum: 6,
      brand: 'Fender',
      minPrice: 1000,
      maxPrice: 5000,
      search: 'jazz',
      sort: 'price_asc',
    });
  });

  test('ignores unknown categories, sorts and invalid numbers', () => {
    const { result } = renderHookWithProviders(useCatalogParamsWithLocation, {
      route: '/instrumentos?categoria=bateria&cordas=muitas&precoMin=-5&ordem=aleatorio',
    });

    expect(result.current.filters).toMatchObject({
      category: undefined,
      stringNum: undefined,
      minPrice: undefined,
      sort: undefined,
    });
  });

  test('writes filter changes to the URL, removes one and clears them keeping search and sort', () => {
    const { result } = renderHookWithProviders(useCatalogParamsWithLocation, {
      route: '/instrumentos?q=jazz&ordem=name',
    });

    act(() => result.current.setCategory('guitarra'));
    act(() => result.current.setStringNum(7));
    act(() => result.current.setPriceRange(1000, undefined));
    expect(result.current.location.search).toBe(
      '?q=jazz&ordem=name&categoria=guitarra&cordas=7&precoMin=1000',
    );

    act(() => result.current.removeFilter('stringNum'));
    expect(result.current.location.search).toBe(
      '?q=jazz&ordem=name&categoria=guitarra&precoMin=1000',
    );

    act(() => result.current.clearFilters());
    expect(result.current.location.search).toBe('?q=jazz&ordem=name');
  });
});
