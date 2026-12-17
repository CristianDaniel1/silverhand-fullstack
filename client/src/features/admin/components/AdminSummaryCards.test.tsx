import { screen } from '@testing-library/react';
import { http, HttpResponse } from 'msw';
import { describe, expect, test } from 'vitest';
import { buildInstrument } from '@/shared/testing/fixtures';
import { API_URL, server } from '@/shared/testing/msw/server';
import { renderWithProviders } from '@/shared/testing/render';
import { AdminSummaryCards } from './AdminSummaryCards';
import { LowStockList } from './LowStockList';

describe('Admin dashboard', () => {
  test('shows where the orders stand, the revenue and what is running out', async () => {
    server.use(
      http.get(`${API_URL}/admin/summary`, () =>
        HttpResponse.json({
          ordersByStatus: {
            PENDING_PAYMENT: 2,
            PAID: 5,
            SHIPPED: 1,
            DELIVERED: 9,
            CANCELED: 0,
            REFUNDED: 1,
          },
          revenue: 12345.6,
          lowStock: [buildInstrument({ name: 'Baixo Spector', stock: 0 })],
        }),
      ),
    );
    renderWithProviders(
      <>
        <AdminSummaryCards />
        <LowStockList />
      </>,
    );

    const paidCard = await screen.findByRole('link', { name: /Pagos, a enviar/ });
    expect(paidCard).toHaveTextContent('5');
    expect(paidCard).toHaveAttribute('href', '/admin/pedidos?status=PAID');
    expect(screen.getByRole('link', { name: /Faturamento/ })).toHaveTextContent('12.345,60');
    expect(screen.getByRole('link', { name: 'Baixo Spector' })).toHaveAttribute(
      'href',
      '/admin/instrumentos/7',
    );
    expect(screen.getByText('Esgotado')).toBeInTheDocument();
  });
});
