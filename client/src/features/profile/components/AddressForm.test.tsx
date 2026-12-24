import { screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { http, HttpResponse } from 'msw';
import { describe, expect, test } from 'vitest';
import { buildUser } from '@/shared/testing/fixtures';
import { API_URL, server } from '@/shared/testing/msw/server';
import { viaCepFound } from '@/shared/testing/msw/via-cep.handlers';
import { renderWithProviders } from '@/shared/testing/render';
import { AddressForm } from './AddressForm';

const user = buildUser();

describe('AddressForm', () => {
  test('fills the address from the CEP and saves it', async () => {
    let sentBody: unknown;
    server.use(
      viaCepFound,
      http.put(`${API_URL}/users/${user.id}`, async ({ request }) => {
        sentBody = await request.json();
        return HttpResponse.json(user);
      }),
    );
    renderWithProviders(<AddressForm user={user} />);

    await userEvent.clear(screen.getByLabelText('CEP'));
    await userEvent.type(screen.getByLabelText('CEP'), '01310100');
    const address = 'Avenida Paulista, Bela Vista, São Paulo - SP';
    await waitFor(() => expect(screen.getByLabelText('Endereço completo')).toHaveValue(address));
    await userEvent.click(screen.getByRole('button', { name: 'Salvar endereço' }));

    await waitFor(() => expect(sentBody).toEqual({ zipCode: '01310-100', address }));
  });

  test('goes back to the saved address', async () => {
    renderWithProviders(<AddressForm user={user} />);

    await userEvent.type(screen.getByLabelText('Endereço completo'), ', apto 7');
    await userEvent.click(screen.getByRole('button', { name: 'Desfazer' }));

    expect(screen.getByLabelText('Endereço completo')).toHaveValue(user.address);
  });
});
