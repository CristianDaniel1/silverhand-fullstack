import { screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { http, HttpResponse } from 'msw';
import { describe, expect, test, vi } from 'vitest';
import { API_URL, server } from '@/shared/testing/msw/server';
import { renderWithProviders } from '@/shared/testing/render';
import { FilterPanel } from './FilterPanel';

describe('FilterPanel', () => {
  test('labels its own price fields when the sidebar and the sheet are both on the page', async () => {
    server.use(
      http.get(`${API_URL}/instruments/facets`, () =>
        HttpResponse.json({ brands: [], minPrice: 900, maxPrice: 25000 }),
      ),
    );
    const handlePriceRange = vi.fn();
    const panelProps = {
      filters: {},
      onCategoryChange: vi.fn(),
      onStringNumChange: vi.fn(),
      onBrandChange: vi.fn(),
      onClear: vi.fn(),
    };
    renderWithProviders(
      <>
        <section aria-label="Lateral">
          <FilterPanel {...panelProps} onPriceRangeChange={vi.fn()} idPrefix="sidebar" />
        </section>
        <section aria-label="Painel">
          <FilterPanel {...panelProps} onPriceRangeChange={handlePriceRange} idPrefix="sheet" />
        </section>
      </>,
    );

    const sheet = within(screen.getByRole('region', { name: 'Painel' }));
    await userEvent.type(sheet.getByLabelText('Mínimo'), '1000');
    await userEvent.type(sheet.getByLabelText('Máximo'), '5000');
    await userEvent.click(sheet.getByRole('button', { name: 'Aplicar preço' }));

    expect(handlePriceRange).toHaveBeenCalledWith(1000, 5000);
  });
});
