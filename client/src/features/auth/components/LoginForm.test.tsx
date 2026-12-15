import { screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { http, HttpResponse } from 'msw';
import { describe, expect, test } from 'vitest';
import { buildUser } from '@/shared/testing/fixtures';
import { API_URL, server } from '@/shared/testing/msw/server';
import { renderWithProviders } from '@/shared/testing/render';
import { LoginForm } from './LoginForm';

describe('LoginForm', () => {
  test('validates the fields before calling the API', async () => {
    renderWithProviders(<LoginForm />, { route: '/login' });

    await userEvent.click(screen.getByRole('button', { name: 'Entrar' }));

    expect(await screen.findByText('E-mail inválido')).toBeInTheDocument();
    expect(screen.getByText('Senha precisa ter pelo menos 6 dígitos')).toBeInTheDocument();
  });

  test('signs in with the typed credentials', async () => {
    let sentBody: unknown;
    server.use(
      http.post(`${API_URL}/auth/login`, async ({ request }) => {
        sentBody = await request.json();
        return HttpResponse.json(buildUser());
      }),
    );
    renderWithProviders(<LoginForm />, { route: '/login' });

    await userEvent.type(screen.getByLabelText('Seu e-mail'), 'cris@silverhand.com');
    await userEvent.type(screen.getByLabelText('Sua senha'), '123456');
    await userEvent.click(screen.getByRole('button', { name: 'Entrar' }));

    await waitFor(() =>
      expect(sentBody).toEqual({ email: 'cris@silverhand.com', password: '123456' }),
    );
  });
});
