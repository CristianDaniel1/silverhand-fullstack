import { screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { http, HttpResponse } from 'msw';
import { describe, expect, test } from 'vitest';
import { buildPage } from '@/shared/testing/build-page';
import { buildInstrument } from '@/shared/testing/fixtures';
import { LocationDisplay } from '@/shared/testing/LocationDisplay';
import { API_URL, server } from '@/shared/testing/msw/server';
import { renderWithProviders } from '@/shared/testing/render';
import { AdminInstrumentList } from './AdminInstrumentList';

const instrument = buildInstrument({ name: 'Baixo Spector' });

const answerList = (isArchived = () => false) => {
  const queries: URLSearchParams[] = [];
  server.use(
    http.get(`${API_URL}/instruments`, ({ request }) => {
      const { searchParams } = new URL(request.url);
      queries.push(searchParams);
      const listed = { ...instrument, archived: isArchived() };
      return HttpResponse.json(buildPage([listed], { total: 40, lastPage: 2 }));
    }),
  );
  return queries;
};

const renderList = (route = '/admin/instrumentos') =>
  renderWithProviders(
    <>
      <AdminInstrumentList />
      <LocationDisplay />
    </>,
    { route },
  );

describe('AdminInstrumentList', () => {
  test('keeps the filters in the URL and goes back to the first page when one changes', async () => {
    const queries = answerList();
    renderList('/admin/instrumentos?pagina=2');
    await screen.findByRole('link', { name: 'Baixo Spector' });
    expect(queries.at(-1)?.get('page')).toBe('2');

    await userEvent.selectOptions(screen.getByLabelText('Categoria'), 'CONTRABAIXO');
    await userEvent.selectOptions(screen.getByLabelText('Situação'), 'only');

    expect(screen.getByTestId('location')).toHaveTextContent(
      '/admin/instrumentos?categoria=CONTRABAIXO&situacao=only',
    );
    await waitFor(() =>
      expect(Object.fromEntries(queries.at(-1) ?? [])).toMatchObject({
        category: 'CONTRABAIXO',
        archived: 'only',
        page: '1',
      }),
    );
  });

  test('moves between pages', async () => {
    const queries = answerList();
    renderList();

    await userEvent.click(await screen.findByRole('button', { name: 'Próxima →' }));

    expect(screen.getByTestId('location')).toHaveTextContent('/admin/instrumentos?pagina=2');
    await waitFor(() => expect(queries.at(-1)?.get('page')).toBe('2'));
  });

  test('archives an instrument only after the confirmation', async () => {
    let isArchived = false;
    answerList(() => isArchived);
    server.use(
      http.delete(`${API_URL}/instruments/${instrument.id}`, () => {
        isArchived = true;
        return HttpResponse.json({ ...instrument, archived: true });
      }),
    );
    renderList();

    await userEvent.click(await screen.findByRole('button', { name: 'Arquivar' }));
    expect(isArchived).toBe(false);
    const dialog = screen.getByRole('dialog', { name: 'Arquivar Baixo Spector?' });
    await userEvent.click(within(dialog).getByRole('button', { name: 'Arquivar' }));

    expect(await screen.findByRole('button', { name: 'Restaurar' })).toBeInTheDocument();
    expect(screen.getByText('Arquivado')).toBeInTheDocument();
  });

  test('offers a retry when the list does not load', async () => {
    server.use(http.get(`${API_URL}/instruments`, () => HttpResponse.json({}, { status: 500 })));
    renderList();
    const retry = await screen.findByRole('button', { name: 'Tentar de novo' });

    answerList();
    await userEvent.click(retry);

    expect(await screen.findByRole('link', { name: 'Baixo Spector' })).toBeInTheDocument();
  });
});
