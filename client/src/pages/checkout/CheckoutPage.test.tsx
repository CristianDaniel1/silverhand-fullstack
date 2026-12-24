import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { http, HttpResponse } from 'msw';
import { describe, expect, test } from 'vitest';
import { buildUser } from '@/shared/testing/fixtures';
import { API_URL, server } from '@/shared/testing/msw/server';
import { renderWithProviders } from '@/shared/testing/render';
import { CheckoutPage } from './CheckoutPage';

describe('CheckoutPage', () => {
  test('offers a retry when the session does not load', async () => {
    let isApiDown = true;
    server.use(
      http.get(`${API_URL}/auth/check`, () =>
        isApiDown ? HttpResponse.json({}, { status: 500 }) : HttpResponse.json(buildUser()),
      ),
      http.get(`${API_URL}/cart`, () =>
        HttpResponse.json({ id: 1, items: [], totalItems: 0, subtotal: 0 }),
      ),
    );
    renderWithProviders(<CheckoutPage />);

    expect(await screen.findByText('Não foi possível carregar sua conta.')).toBeInTheDocument();

    isApiDown = false;
    await userEvent.click(screen.getByRole('button', { name: 'Tentar de novo' }));

    expect(
      await screen.findByRole('heading', { name: 'Seu carrinho está vazio' }),
    ).toBeInTheDocument();
  });
});
