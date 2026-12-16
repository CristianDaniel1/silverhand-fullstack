import { screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { http, HttpResponse } from 'msw';
import { describe, expect, test } from 'vitest';
import { API_URL, server } from '@/shared/testing/msw/server';
import { renderWithProviders } from '@/shared/testing/render';
import { ChangePasswordForm } from './ChangePasswordForm';

const USER_ID = '0e7dc832-b949-49ed-9882-e496cfac5b3e';

const fillPasswords = async (current: string, newPassword: string, confirmation: string) => {
  await userEvent.type(screen.getByLabelText('Senha atual'), current);
  await userEvent.type(screen.getByLabelText('Nova senha'), newPassword);
  await userEvent.type(screen.getByLabelText('Confirme a nova senha'), confirmation);
  await userEvent.click(screen.getByRole('button', { name: 'Alterar senha' }));
};

describe('ChangePasswordForm', () => {
  test('checks the confirmation before calling the API', async () => {
    renderWithProviders(<ChangePasswordForm userId={USER_ID} />);

    await fillPasswords('antiga123', 'nova-senha', 'outra-senha');

    expect(await screen.findByText('As senhas não coincidem')).toBeInTheDocument();
  });

  test('marks the current password when the API says it is wrong', async () => {
    server.use(
      http.patch(`${API_URL}/users/${USER_ID}/password`, () =>
        HttpResponse.json(
          { error: 'Senha atual incorreta', code: 'INVALID_PASSWORD' },
          { status: 400 },
        ),
      ),
    );
    renderWithProviders(<ChangePasswordForm userId={USER_ID} />);

    await fillPasswords('errada', 'nova-senha', 'nova-senha');

    expect(await screen.findByText('Senha atual incorreta')).toBeInTheDocument();
    expect(screen.getByLabelText('Senha atual')).toHaveAttribute('aria-invalid', 'true');
  });

  test('sends the current and the new password, then clears the form', async () => {
    let sentBody: unknown;
    server.use(
      http.patch(`${API_URL}/users/${USER_ID}/password`, async ({ request }) => {
        sentBody = await request.json();
        return new HttpResponse(null, { status: 204 });
      }),
    );
    renderWithProviders(<ChangePasswordForm userId={USER_ID} />);

    await fillPasswords('antiga123', 'nova-senha', 'nova-senha');

    await waitFor(() =>
      expect(sentBody).toEqual({ currentPassword: 'antiga123', newPassword: 'nova-senha' }),
    );
    await waitFor(() => expect(screen.getByLabelText('Senha atual')).toHaveValue(''));
  });
});
