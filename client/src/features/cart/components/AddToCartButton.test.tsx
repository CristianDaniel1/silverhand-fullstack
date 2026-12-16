import { screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { delay, http, HttpResponse } from 'msw';
import { describe, expect, test } from 'vitest';
import { buildInstrument } from '@/shared/testing/fixtures';
import { API_URL, server } from '@/shared/testing/msw/server';
import { renderWithProviders } from '@/shared/testing/render';
import { AddToCartButton } from './AddToCartButton';

describe('AddToCartButton', () => {
  test('adds the quantity and blocks repeated clicks while the request runs', async () => {
    const sentBodies: unknown[] = [];
    server.use(
      http.post(`${API_URL}/cart/items`, async ({ request }) => {
        sentBodies.push(await request.json());
        await delay(50);
        return HttpResponse.json(
          { id: 1, instrumentId: 7, quantity: 2, lineTotal: 200, instrument: buildInstrument() },
          { status: 201 },
        );
      }),
      http.get(`${API_URL}/cart`, () =>
        HttpResponse.json({ id: 1, items: [], totalItems: 0, subtotal: 0 }),
      ),
    );
    renderWithProviders(<AddToCartButton instrument={buildInstrument()} quantity={2} />);

    const button = screen.getByRole('button', { name: /Adicionar Guitarra Fender/ });
    await userEvent.click(button);

    expect(button).toBeDisabled();
    await waitFor(() => expect(button).toBeEnabled());
    expect(sentBodies).toEqual([{ instrumentId: 7, quantity: 2 }]);
  });

  test('cannot add a sold out instrument', () => {
    renderWithProviders(<AddToCartButton instrument={buildInstrument({ stock: 0 })} />);

    expect(screen.getByRole('button', { name: 'Esgotado' })).toBeDisabled();
  });
});
