import { screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { http, HttpResponse } from 'msw';
import { describe, expect, test } from 'vitest';
import { buildUser } from '@/shared/testing/fixtures';
import { findAxeViolations } from '@/shared/testing/axe';
import { API_URL, server } from '@/shared/testing/msw/server';
import { renderWithProviders } from '@/shared/testing/render';
import { LoginForm } from './LoginForm';

describe('LoginForm', () => {
  test('validates the fields before calling the API', async () => {
    renderWithProviders(<LoginForm />, { route: '/login' });

    await userEvent.click(screen.getByRole('button', { name: 'Entrar' }));

    expect(await screen.findByText('Informe o seu e-mail')).toBeInTheDocument();
    expect(screen.getByText('Informe a sua senha')).toBeInTheDocument();
    expect(screen.getByLabelText('E-mail')).toHaveAttribute('aria-invalid', 'true');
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

    await userEvent.type(screen.getByLabelText('E-mail'), 'cris@silverhand.com');
    await userEvent.type(screen.getByLabelText('Senha'), '123456');
    await userEvent.click(screen.getByRole('button', { name: 'Entrar' }));

    await waitFor(() =>
      expect(sentBody).toEqual({ email: 'cris@silverhand.com', password: '123456' }),
    );
  });

  test('shows the API message when the credentials are wrong', async () => {
    server.use(
      http.post(`${API_URL}/auth/login`, () =>
        HttpResponse.json({ error: 'E-mail ou senha incorretos' }, { status: 401 }),
      ),
    );
    const { container } = renderWithProviders(<LoginForm />, { route: '/login' });

    await userEvent.type(screen.getByLabelText('E-mail'), 'cris@silverhand.com');
    await userEvent.type(screen.getByLabelText('Senha'), 'errada');
    await userEvent.click(screen.getByRole('button', { name: 'Entrar' }));

    expect(await screen.findByRole('alert')).toHaveTextContent('E-mail ou senha incorretos');
    expect(await findAxeViolations(container)).toEqual([]);
  });
});
