import { screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { http, HttpResponse } from 'msw';
import { describe, expect, test } from 'vitest';
import { buildInstrument } from '@/shared/testing/fixtures';
import { LocationDisplay } from '@/shared/testing/LocationDisplay';
import { API_URL, server } from '@/shared/testing/msw/server';
import { renderWithProviders } from '@/shared/testing/render';
import { CatalogView } from './CatalogView';

const requestedQueries: string[] = [];

const answerCatalog = (total = 1) => {
  requestedQueries.length = 0;
  server.use(
    http.get(`${API_URL}/instruments/facets`, () =>
      HttpResponse.json({ brands: ['Fender', 'Gibson'], minPrice: 900, maxPrice: 25000 }),
    ),
    http.get(`${API_URL}/instruments`, ({ request }) => {
      requestedQueries.push(new URL(request.url).search);
      const items = total ? [buildInstrument()] : [];
      return HttpResponse.json({
        items,
        page: 1,
        limit: 12,
        total,
        lastPage: 1,
        hasNextPage: false,
        hasPreviousPage: false,
      });
    }),
  );
};

const renderCatalog = (route: string) =>
  renderWithProviders(
    <>
      <CatalogView />
      <LocationDisplay />
    </>,
    { route },
  );

describe('CatalogView', () => {
  test('sends the URL filters to the API and shows them as removable chips', async () => {
    answerCatalog();
    renderCatalog('/instrumentos?categoria=guitarra&marca=Fender&ordem=price_asc');

    expect(await screen.findByRole('heading', { name: 'Guitarras' })).toBeInTheDocument();
    expect(await screen.findByText('1 instrumento')).toBeInTheDocument();
    expect(requestedQueries[0]).toContain('category=guitarra');
    expect(requestedQueries[0]).toContain('brand=Fender');
    expect(requestedQueries[0]).toContain('sort=price_asc');

    await userEvent.click(screen.getByRole('button', { name: 'Remover filtro Fender' }));

    expect(screen.getByTestId('location')).toHaveTextContent(
      '/instrumentos?categoria=guitarra&ordem=price_asc',
    );
    await waitFor(() => expect(requestedQueries.at(-1)).not.toContain('brand='));
  });

  test('applies a filter and a sort through the URL', async () => {
    answerCatalog();
    renderCatalog('/instrumentos');

    const sidebar = await screen.findByRole('complementary', { name: 'Filtros' });
    await userEvent.click(within(sidebar).getByRole('radio', { name: 'Violões' }));
    await userEvent.selectOptions(screen.getByLabelText('Ordenar por'), 'price_desc');

    expect(screen.getByTestId('location')).toHaveTextContent(
      '/instrumentos?categoria=violao&ordem=price_desc',
    );
  });

  test('shows Johnny and a way out when nothing matches', async () => {
    answerCatalog(0);
    renderCatalog('/instrumentos?categoria=violao&marca=Fender&q=theremin');

    expect(
      await screen.findByRole('heading', { name: 'Nenhum instrumento encontrado' }),
    ).toBeInTheDocument();
    await userEvent.click(screen.getByRole('button', { name: 'Limpar filtros e busca' }));

    expect(screen.getByTestId('location')).toHaveTextContent(/^\/instrumentos$/);
  });
});
