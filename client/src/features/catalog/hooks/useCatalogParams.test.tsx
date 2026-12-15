import { act } from '@testing-library/react';
import { useLocation } from 'react-router';
import { describe, expect, test } from 'vitest';
import { renderHookWithProviders } from '@/shared/testing/render';
import { useCatalogParams } from './useCatalogParams';

const useCatalogParamsWithLocation = () => ({ ...useCatalogParams(), location: useLocation() });

describe('useCatalogParams', () => {
  test('reads the filters from the URL', () => {
    const { result } = renderHookWithProviders(useCatalogParamsWithLocation, {
      route: '/?categoria=violao&cordas=6&q=fender',
    });

    expect(result.current.filters).toEqual({ category: 'violao', stringNum: 6, search: 'fender' });
  });

  test('ignores unknown categories and invalid string counts', () => {
    const { result } = renderHookWithProviders(useCatalogParamsWithLocation, {
      route: '/?categoria=bateria&cordas=muitas',
    });

    expect(result.current.filters).toEqual({
      category: undefined,
      stringNum: undefined,
      search: undefined,
    });
  });

  test('writes filter changes to the URL and clears them, keeping the search', () => {
    const { result } = renderHookWithProviders(useCatalogParamsWithLocation, { route: '/?q=jazz' });

    act(() => result.current.setCategory('guitarra'));
    act(() => result.current.setStringNum(7));
    expect(result.current.location.search).toBe('?q=jazz&categoria=guitarra&cordas=7');

    act(() => result.current.clearFilters());
    expect(result.current.location.search).toBe('?q=jazz');
  });
});
