import { screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { http, HttpResponse } from 'msw';
import { describe, expect, test } from 'vitest';
import { buildInstrument } from '@/shared/testing/fixtures';
import { API_URL, server } from '@/shared/testing/msw/server';
import { renderWithProviders } from '@/shared/testing/render';
import type { CartItem as CartItemData } from '../interfaces/cart.interface';
import { CartItem } from './CartItem';

const buildCartItem = (quantity: number): CartItemData => ({
  id: 3,
  instrumentId: 7,
  quantity,
  lineTotal: 100 * quantity,
  instrument: buildInstrument({ price: 100 }),
});

describe('CartItem', () => {
  test('increases the quantity with an absolute value', async () => {
    let sentBody: unknown;
    server.use(
      http.patch(`${API_URL}/cart/items/3`, async ({ request }) => {
        sentBody = await request.json();
        return HttpResponse.json(buildCartItem(3));
      }),
    );
    renderWithProviders(<CartItem cartItem={buildCartItem(2)} />);

    await userEvent.click(screen.getByRole('button', { name: 'Aumentar quantidade' }));

    await waitFor(() => expect(sentBody).toEqual({ quantity: 3 }));
  });

  test('removes the item when decreasing from one unit', async () => {
    let wasDeleted = false;
    server.use(
      http.delete(`${API_URL}/cart/items/3`, () => {
        wasDeleted = true;
        return new HttpResponse(null, { status: 204 });
      }),
    );
    renderWithProviders(<CartItem cartItem={buildCartItem(1)} />);

    await userEvent.click(screen.getByRole('button', { name: 'Diminuir quantidade' }));

    await waitFor(() => expect(wasDeleted).toBe(true));
  });

  test('has no controls in the compact (checkout) version', () => {
    renderWithProviders(<CartItem cartItem={buildCartItem(2)} isCompact />);

    expect(screen.queryByRole('button')).not.toBeInTheDocument();
    expect(screen.getByText('2 x R$ 100,00')).toBeInTheDocument();
  });
});
