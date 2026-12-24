import { screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { delay, http, HttpResponse } from 'msw';
import { describe, expect, test } from 'vitest';
import { buildInstrument } from '@/shared/testing/fixtures';
import { API_URL, server } from '@/shared/testing/msw/server';
import { renderWithProviders } from '@/shared/testing/render';
import { useCart } from '../hooks/queries/useCart';
import type { Cart, CartItem } from '../interfaces/cart.interface';
import { CartLine } from './CartLine';

const buildCartItem = (quantity: number, stock = 5): CartItem => ({
  id: 3,
  instrumentId: 7,
  quantity,
  lineTotal: 100 * quantity,
  instrument: buildInstrument({ price: 100, stock }),
});

const buildCart = (quantity: number, stock = 5): Cart => ({
  id: 1,
  items: [buildCartItem(quantity, stock)],
  totalItems: quantity,
  subtotal: 100 * quantity,
});

/** Renders the line from the cached cart, as the drawer does. */
const CartFromCache = () => {
  const { data: cart } = useCart(true);
  const cartItem = cart?.items[0];
  return cartItem ? <CartLine cartItem={cartItem} /> : <p>vazio</p>;
};

describe('CartLine', () => {
  test('sends the new absolute quantity', async () => {
    let sentBody: unknown;
    server.use(
      http.patch(`${API_URL}/cart/items/3`, async ({ request }) => {
        sentBody = await request.json();
        return HttpResponse.json(buildCartItem(3));
      }),
      http.get(`${API_URL}/cart`, () => HttpResponse.json(buildCart(2))),
    );
    renderWithProviders(<CartLine cartItem={buildCartItem(2)} />);

    await userEvent.click(screen.getByRole('button', { name: 'Aumentar quantidade' }));

    await waitFor(() => expect(sentBody).toEqual({ quantity: 3 }));
  });

  test('shows the new quantity at once and rolls back when the API refuses it', async () => {
    const serverCart = buildCart(2);
    server.use(
      http.get(`${API_URL}/cart`, () => HttpResponse.json(serverCart)),
      http.patch(`${API_URL}/cart/items/3`, async () => {
        await delay(50);
        return HttpResponse.json(
          { error: 'Estoque insuficiente', code: 'OUT_OF_STOCK' },
          { status: 409 },
        );
      }),
    );
    renderWithProviders(<CartFromCache />);
    await userEvent.click(await screen.findByRole('button', { name: 'Aumentar quantidade' }));
    expect(screen.getByText('3 × R$ 100,00')).toBeInTheDocument();

    expect(await screen.findByText('2 × R$ 100,00')).toBeInTheDocument();
  });

  test('stops at the stock and says so', () => {
    renderWithProviders(<CartLine cartItem={buildCartItem(2, 2)} />);

    expect(screen.getByRole('button', { name: 'Aumentar quantidade' })).toBeDisabled();
    expect(screen.getByText('Só temos 2')).toBeInTheDocument();
  });

  test('stops at the limit per item when the stock is larger', () => {
    renderWithProviders(<CartLine cartItem={buildCartItem(10, 30)} />);

    expect(screen.getByRole('button', { name: 'Aumentar quantidade' })).toBeDisabled();
    expect(screen.getByText('Limite de 10 unidades')).toBeInTheDocument();
  });

  test('removes the item when decreasing from one unit', async () => {
    let wasDeleted = false;
    server.use(
      http.delete(`${API_URL}/cart/items/3`, () => {
        wasDeleted = true;
        return new HttpResponse(null, { status: 204 });
      }),
      http.get(`${API_URL}/cart`, () => HttpResponse.json(buildCart(1))),
    );
    renderWithProviders(<CartLine cartItem={buildCartItem(1)} />);

    await userEvent.click(screen.getByRole('button', { name: 'Diminuir quantidade' }));

    await waitFor(() => expect(wasDeleted).toBe(true));
  });

  test('has no controls in the read-only (checkout) version', () => {
    renderWithProviders(<CartLine cartItem={buildCartItem(2)} isReadOnly />);

    expect(screen.queryByRole('button')).not.toBeInTheDocument();
    expect(screen.getByText('2 × R$ 100,00')).toBeInTheDocument();
  });
});
