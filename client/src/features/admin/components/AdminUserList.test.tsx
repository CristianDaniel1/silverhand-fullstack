import { screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { http, HttpResponse } from 'msw';
import { describe, expect, test } from 'vitest';
import { buildUser } from '@/shared/testing/fixtures';
import { API_URL, server } from '@/shared/testing/msw/server';
import { renderWithProviders } from '@/shared/testing/render';
import { AdminUserList } from './AdminUserList';

const admin = buildUser({ id: 'admin-id', name: 'Johnny Silverhand', role: 'ADMIN_ROLE' });
const customer = buildUser({ id: 'customer-id', name: 'Kerry Eurodyne', email: 'kerry@x.test' });

const userPage = (items = [admin, customer]) => ({
  items,
  page: 1,
  limit: 20,
  total: items.length,
  lastPage: 1,
  hasNextPage: false,
  hasPreviousPage: false,
});

describe('AdminUserList', () => {
  test('promotes another user after a confirmation, never the signed-in admin', async () => {
    let sentRole: unknown;
    server.use(
      http.get(`${API_URL}/users`, () => HttpResponse.json(userPage())),
      http.patch(`${API_URL}/users/${customer.id}/role`, async ({ request }) => {
        sentRole = await request.json();
        return HttpResponse.json({ ...customer, role: 'ADMIN_ROLE' });
      }),
    );
    renderWithProviders(<AdminUserList currentUserId={admin.id} />);

    const ownRow = (await screen.findByText('Johnny Silverhand')).closest('tr');
    expect(ownRow).not.toBeNull();
    if (ownRow) expect(within(ownRow).queryByRole('button')).not.toBeInTheDocument();

    await userEvent.click(screen.getByRole('button', { name: 'Promover a admin' }));
    const dialog = screen.getByRole('dialog', { name: 'Promover a admin: Kerry Eurodyne?' });
    await userEvent.click(within(dialog).getByRole('button', { name: 'Promover a admin' }));

    await waitFor(() => expect(sentRole).toEqual({ role: 'ADMIN_ROLE' }));
  });

  test('searches by the term kept in the URL', async () => {
    const searches: (string | null)[] = [];
    server.use(
      http.get(`${API_URL}/users`, ({ request }) => {
        const search = new URL(request.url).searchParams.get('search');
        searches.push(search);
        return HttpResponse.json(userPage(search ? [customer] : [admin, customer]));
      }),
    );
    renderWithProviders(<AdminUserList currentUserId={admin.id} />);

    await userEvent.type(await screen.findByRole('searchbox', { name: 'Buscar' }), 'kerry{Enter}');

    expect(await screen.findByText('1 usuário')).toBeInTheDocument();
    expect(searches).toEqual([null, 'kerry']);
  });
});
