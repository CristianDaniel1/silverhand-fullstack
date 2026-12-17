import { screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { http, HttpResponse } from 'msw';
import { describe, expect, test } from 'vitest';
import { API_URL, server } from '@/shared/testing/msw/server';
import { renderWithProviders } from '@/shared/testing/render';
import { buildOrder, buildPayment } from '../../testing/order.fixtures';
import { OrderStatusActions } from './OrderStatusActions';

const paidOrder = buildOrder({
  status: 'PAID',
  nextStatuses: ['SHIPPED', 'REFUNDED'],
  payment: buildPayment({ status: 'APPROVED', paidAt: '2026-12-15T12:05:00.000Z' }),
});

describe('OrderStatusActions', () => {
  test('offers only the next steps the API allows', () => {
    renderWithProviders(<OrderStatusActions order={paidOrder} />);

    expect(screen.getAllByRole('button').map((button) => button.textContent)).toEqual([
      'Marcar como enviado',
      'Estornar pagamento',
    ]);
  });

  test('ships right away but asks before refunding', async () => {
    const sentStatuses: unknown[] = [];
    server.use(
      http.patch(`${API_URL}/orders/${paidOrder.id}/status`, async ({ request }) => {
        const body = (await request.json()) as { status: string };
        sentStatuses.push(body.status);
        return HttpResponse.json(buildOrder({ status: 'SHIPPED', nextStatuses: ['DELIVERED'] }));
      }),
    );
    renderWithProviders(<OrderStatusActions order={paidOrder} />);

    await userEvent.click(screen.getByRole('button', { name: 'Estornar pagamento' }));
    const dialog = screen.getByRole('dialog', { name: 'Estornar pagamento?' });
    expect(dialog).toHaveTextContent('voltam para o estoque');
    await userEvent.click(within(dialog).getByRole('button', { name: 'Voltar' }));
    expect(sentStatuses).toEqual([]);

    await userEvent.click(screen.getByRole('button', { name: 'Marcar como enviado' }));
    await waitFor(() => expect(sentStatuses).toEqual(['SHIPPED']));
  });

  test('says when the order is closed', () => {
    renderWithProviders(
      <OrderStatusActions order={buildOrder({ status: 'DELIVERED', nextStatuses: [] })} />,
    );

    expect(screen.getByText(/não há próximos passos/)).toBeInTheDocument();
    expect(screen.queryByRole('button')).not.toBeInTheDocument();
  });
});
