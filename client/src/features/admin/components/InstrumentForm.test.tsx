import { screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { http, HttpResponse } from 'msw';
import { Route, Routes } from 'react-router';
import { describe, expect, test } from 'vitest';
import { findAxeViolations } from '@/shared/testing/axe';
import { buildInstrument } from '@/shared/testing/fixtures';
import { LocationDisplay } from '@/shared/testing/LocationDisplay';
import { API_URL, server } from '@/shared/testing/msw/server';
import { renderWithProviders } from '@/shared/testing/render';
import { InstrumentForm } from './InstrumentForm';

const fillRequiredFields = async () => {
  await userEvent.type(screen.getByLabelText('Nome'), 'Guitarra Gibson Les Paul');
  await userEvent.type(screen.getByLabelText('Marca'), 'Gibson');
  await userEvent.selectOptions(screen.getByLabelText('Categoria'), 'GUITARRA');
  await userEvent.type(screen.getByLabelText('Preço (R$)'), '21999.9');
  await userEvent.clear(screen.getByLabelText('Estoque'));
  await userEvent.type(screen.getByLabelText('Estoque'), '3');
};

const renderNewInstrumentForm = () =>
  renderWithProviders(
    <>
      <Routes>
        <Route path="/admin/instrumentos/novo" element={<InstrumentForm />} />
        <Route path="*" element={null} />
      </Routes>
      <LocationDisplay />
    </>,
    { route: '/admin/instrumentos/novo' },
  );

describe('InstrumentForm', () => {
  test('explains each missing field and half-filled spec before sending anything', async () => {
    const { container } = renderNewInstrumentForm();

    await userEvent.type(screen.getByLabelText('Nome 1'), 'Corpo');
    await userEvent.click(screen.getByRole('button', { name: 'Cadastrar instrumento' }));

    expect(await screen.findByText('Informe o nome (ao menos 2 letras)')).toBeInTheDocument();
    expect(screen.getByText('Informe a marca')).toBeInTheDocument();
    expect(screen.getByLabelText('Categoria')).toHaveAccessibleDescription('Escolha a categoria');
    expect(screen.getByText('Informe o preço')).toBeInTheDocument();
    expect(screen.getByText('Informe o valor')).toBeInTheDocument();
    expect(screen.getByLabelText('Nome')).toHaveAttribute('aria-invalid', 'true');
    expect(await findAxeViolations(container)).toEqual([]);
  });

  test('creates the instrument with its specs and opens its page to add photos', async () => {
    let sentBody: unknown;
    server.use(
      http.post(`${API_URL}/instruments`, async ({ request }) => {
        sentBody = await request.json();
        return HttpResponse.json(buildInstrument({ id: 42 }), { status: 201 });
      }),
    );
    renderNewInstrumentForm();

    await fillRequiredFields();
    await userEvent.type(screen.getByLabelText('Nome 1'), 'Corpo');
    await userEvent.type(screen.getByLabelText('Valor 1'), 'Mogno');
    await userEvent.click(screen.getByRole('button', { name: 'Adicionar especificação' }));
    await userEvent.click(screen.getByRole('button', { name: 'Cadastrar instrumento' }));

    expect(await screen.findByTestId('location')).toHaveTextContent('/admin/instrumentos/42');
    expect(sentBody).toEqual({
      name: 'Guitarra Gibson Les Paul',
      brand: 'Gibson',
      category: 'GUITARRA',
      stringNum: 6,
      price: 21999.9,
      stock: 3,
      isFeatured: false,
      description: null,
      legend: null,
      specs: { Corpo: 'Mogno' },
    });
  });

  test('shows a duplicated name next to the name field', async () => {
    server.use(
      http.post(`${API_URL}/instruments`, () =>
        HttpResponse.json(
          {
            error: 'Já existe um instrumento chamado Guitarra Gibson Les Paul',
            code: 'INSTRUMENT_EXISTS',
          },
          { status: 409 },
        ),
      ),
    );
    renderNewInstrumentForm();

    await fillRequiredFields();
    await userEvent.click(screen.getByRole('button', { name: 'Cadastrar instrumento' }));

    await waitFor(() =>
      expect(screen.getByLabelText('Nome')).toHaveAccessibleDescription(
        expect.stringContaining('Já existe um instrumento'),
      ),
    );
  });

  test('undoes the changes, specs included, and keeps working afterwards', async () => {
    let sentBody: unknown;
    const instrument = buildInstrument({ specs: { Corpo: 'Amieiro' } });
    server.use(
      http.put(`${API_URL}/instruments/${instrument.id}`, async ({ request }) => {
        sentBody = await request.json();
        return HttpResponse.json(instrument);
      }),
    );
    renderWithProviders(<InstrumentForm instrument={instrument} />);

    await userEvent.type(screen.getByLabelText('Marca'), ' Japan');
    await userEvent.type(screen.getByLabelText('Valor 1'), ' claro');
    await userEvent.click(screen.getByRole('button', { name: 'Desfazer' }));
    expect(screen.getByLabelText('Marca')).toHaveValue('Fender');
    expect(screen.getByLabelText('Valor 1')).toHaveValue('Amieiro');

    await userEvent.type(screen.getByLabelText('Valor 1'), ' maciço');
    await userEvent.click(screen.getByRole('button', { name: 'Salvar alterações' }));
    await waitFor(() =>
      expect(sentBody).toMatchObject({ brand: 'Fender', specs: { Corpo: 'Amieiro maciço' } }),
    );
  });

  test('edits an instrument, starting from its saved values', async () => {
    let sentBody: unknown;
    const instrument = buildInstrument({ specs: { Corpo: 'Amieiro' }, description: 'Clássica.' });
    server.use(
      http.put(`${API_URL}/instruments/${instrument.id}`, async ({ request }) => {
        sentBody = await request.json();
        return HttpResponse.json({ ...instrument, stock: 9 });
      }),
    );
    renderWithProviders(<InstrumentForm instrument={instrument} />);

    expect(screen.getByRole('button', { name: 'Salvar alterações' })).toBeDisabled();
    expect(screen.getByLabelText('Valor 1')).toHaveValue('Amieiro');

    await userEvent.clear(screen.getByLabelText('Estoque'));
    await userEvent.type(screen.getByLabelText('Estoque'), '9');
    await userEvent.click(screen.getByRole('button', { name: 'Salvar alterações' }));

    await waitFor(() =>
      expect(sentBody).toMatchObject({
        stock: 9,
        description: 'Clássica.',
        specs: { Corpo: 'Amieiro' },
      }),
    );
  });
});
