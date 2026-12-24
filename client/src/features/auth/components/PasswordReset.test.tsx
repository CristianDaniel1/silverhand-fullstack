import { screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { http, HttpResponse } from 'msw';
import { describe, expect, test } from 'vitest';
import { LocationDisplay } from '@/shared/testing/LocationDisplay';
import { API_URL, server } from '@/shared/testing/msw/server';
import { renderWithProviders } from '@/shared/testing/render';
import { ForgotPasswordForm } from './ForgotPasswordForm';
import { ResetPasswordForm } from './ResetPasswordForm';

const setNewPassword = async () => {
  await userEvent.type(screen.getByLabelText('Nova senha'), 'nova-senha');
  await userEvent.type(screen.getByLabelText('Confirme a nova senha'), 'nova-senha');
  await userEvent.click(screen.getByRole('button', { name: 'Salvar nova senha' }));
};

describe('password reset', () => {
  test('confirms the request without saying whether the account exists', async () => {
    server.use(
      http.post(`${API_URL}/auth/request-password-reset`, () => HttpResponse.json({ message: '' })),
    );
    renderWithProviders(<ForgotPasswordForm />);

    await userEvent.type(screen.getByLabelText('E-mail'), 'judy@exemplo.dev');
    await userEvent.click(screen.getByRole('button', { name: 'Enviar link' }));

    expect(await screen.findByRole('heading', { name: 'Confira seu e-mail' })).toBeInTheDocument();
    expect(screen.getByText(/Se existir uma conta para judy@exemplo.dev/)).toBeInTheDocument();
  });

  test('sends the token of the link with the new password and opens the login', async () => {
    let sentBody: unknown;
    server.use(
      http.post(`${API_URL}/auth/reset-password`, async ({ request }) => {
        sentBody = await request.json();
        return HttpResponse.json({ message: '' });
      }),
    );
    renderWithProviders(
      <>
        <ResetPasswordForm token="token-do-link" />
        <LocationDisplay />
      </>,
      { route: '/reset-senha' },
    );

    await setNewPassword();

    await waitFor(() => expect(screen.getByTestId('location')).toHaveTextContent('/login'));
    expect(sentBody).toEqual({ token: 'token-do-link', newPassword: 'nova-senha' });
  });

  test('says when the link has expired', async () => {
    server.use(
      http.post(`${API_URL}/auth/reset-password`, () =>
        HttpResponse.json({ error: 'Link inválido ou expirado' }, { status: 400 }),
      ),
    );
    renderWithProviders(<ResetPasswordForm token="velho" />);

    await setNewPassword();

    expect(await screen.findByRole('alert')).toHaveTextContent('Link inválido ou expirado');
  });
});
