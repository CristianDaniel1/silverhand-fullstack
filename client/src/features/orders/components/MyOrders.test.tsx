import { screen } from '@testing-library/react';
import { http, HttpResponse } from 'msw';
import { describe, expect, test } from 'vitest';
import { buildPage } from '@/shared/testing/build-page';
import { API_URL, server } from '@/shared/testing/msw/server';
import { renderWithProviders } from '@/shared/testing/render';
import type { Order } from '../interfaces/order.interface';
import { buildOrder } from '../testing/order.fixtures';
import { MyOrders } from './MyOrders';

const answerOrders = (orders: Order[]) =>
  server.use(http.get(`${API_URL}/orders/mine`, () => HttpResponse.json(buildPage(orders))));

const [boughtItem] = buildOrder().items;

describe('MyOrders', () => {
  test('sums up each order and links to its page', async () => {
    if (!boughtItem) throw new Error('The order fixture has no items');
    const items = [1, 2, 3, 4, 5].map((id) => ({ ...boughtItem, id, quantity: 2 }));
    const order = buildOrder({ items });
    answerOrders([order]);
    renderWithProviders(<MyOrders />);

    expect(await screen.findByRole('link', { name: 'Pedido #A1B2C3D4' })).toHaveAttribute(
      'href',
      `/pedidos/${order.id}`,
    );
    expect(screen.getByText('e mais 4 produtos')).toBeInTheDocument();
    expect(screen.getByText(/10 itens · Pix/)).toBeInTheDocument();
    expect(screen.getByText('+2')).toBeInTheDocument();
    expect(screen.getByText('Aguardando pagamento')).toBeInTheDocument();
  });

  test('invites to the catalog when there are no orders', async () => {
    answerOrders([]);
    renderWithProviders(<MyOrders />);

    expect(await screen.findByRole('heading', { name: 'Nenhum pedido ainda' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Ver instrumentos' })).toHaveAttribute(
      'href',
      '/instrumentos',
    );
  });
});
