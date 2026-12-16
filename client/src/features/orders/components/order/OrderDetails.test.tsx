import { screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { http, HttpResponse } from 'msw';
import { describe, expect, test } from 'vitest';
import { findAxeViolations } from '@/shared/testing/axe';
import { API_URL, server } from '@/shared/testing/msw/server';
import { renderWithProviders } from '@/shared/testing/render';
import { useOrder } from '../../hooks/queries/useOrder';
import { buildOrder, buildPayment } from '../../testing/order.fixtures';
import { OrderDetails } from './OrderDetails';

const ORDER_ID = buildOrder().id;

/** The page reads the order from the query cache, as the real route does. */
const OrderFromApi = () => {
  const { data: order } = useOrder(ORDER_ID);
  return order ? <OrderDetails order={order} /> : null;
};

describe('OrderDetails', () => {
  test('simulates the Pix payment and shows the order as paid', async () => {
    let order = buildOrder();
    server.use(
      http.get(`${API_URL}/orders/${ORDER_ID}`, () => HttpResponse.json(order)),
      http.get(`${API_URL}/orders/mine`, () => HttpResponse.json({ items: [] })),
      http.post(`${API_URL}/orders/${ORDER_ID}/payment/pix/confirm`, () => {
        order = buildOrder({
          status: 'PAID',
          payment: buildPayment({ status: 'APPROVED', paidAt: '2026-12-15T12:05:00.000Z' }),
        });
        return HttpResponse.json(order);
      }),
    );
    const { container } = renderWithProviders(<OrderFromApi />);

    expect(await screen.findByLabelText('Pix copia e cola')).toHaveValue(buildPayment().pixCode);
    expect(await findAxeViolations(container)).toEqual([]);

    await userEvent.click(screen.getByRole('button', { name: 'Simular pagamento' }));

    expect(await screen.findByRole('heading', { name: 'Pedido confirmado' })).toBeInTheDocument();
    const timeline = screen.getByRole('list', { name: 'Andamento do pedido' });
    expect(within(timeline).getByText('Pago').closest('li')).toHaveAttribute(
      'aria-current',
      'step',
    );
  });

  test('cancels an unpaid order after confirming', async () => {
    let wasCanceled = false;
    server.use(
      http.get(`${API_URL}/orders/${ORDER_ID}`, () => HttpResponse.json(buildOrder())),
      http.get(`${API_URL}/orders/mine`, () => HttpResponse.json({ items: [] })),
      http.post(`${API_URL}/orders/${ORDER_ID}/cancel`, () => {
        wasCanceled = true;
        return HttpResponse.json(buildOrder({ status: 'CANCELED' }));
      }),
    );
    renderWithProviders(<OrderFromApi />);

    await userEvent.click(await screen.findByRole('button', { name: 'Cancelar pedido' }));
    const dialog = screen.getByRole('dialog', { name: 'Cancelar este pedido?' });
    await userEvent.click(within(dialog).getByRole('button', { name: 'Cancelar pedido' }));

    await waitFor(() => expect(wasCanceled).toBe(true));
    expect(await screen.findByRole('status')).toHaveTextContent('Cancelado');
  });

  test('offers another card after a declined payment', () => {
    renderWithProviders(
      <OrderDetails
        order={buildOrder({
          payment: buildPayment({
            method: 'CARD',
            status: 'DECLINED',
            cardLast4: '0002',
            pixCode: null,
          }),
        })}
      />,
    );

    expect(screen.getByRole('alert')).toHaveTextContent('O cartão final 0002 foi recusado.');
    expect(screen.getByRole('form', { name: 'Tentar com outro cartão' })).toBeInTheDocument();
    expect(screen.queryByLabelText('Pix copia e cola')).not.toBeInTheDocument();
  });
});
