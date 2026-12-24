import { screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { http, HttpResponse } from 'msw';
import { describe, expect, test } from 'vitest';
import { findAxeViolations } from '@/shared/testing/axe';
import { buildUser } from '@/shared/testing/fixtures';
import { LocationDisplay } from '@/shared/testing/LocationDisplay';
import { API_URL, server } from '@/shared/testing/msw/server';
import { viaCepFound } from '@/shared/testing/msw/via-cep.handlers';
import { renderWithProviders } from '@/shared/testing/render';
import { RegisterForm } from './RegisterForm';

const renderForm = () =>
  renderWithProviders(
    <>
      <RegisterForm />
      <LocationDisplay />
    </>,
    { route: '/cadastro' },
  );

const fillForm = async (confirmation = 'samurai2077') => {
  await userEvent.type(screen.getByLabelText('Nome completo'), 'Judy Alvarez');
  await userEvent.type(screen.getByLabelText('E-mail'), 'judy@exemplo.dev');
  await userEvent.type(screen.getByLabelText('CPF'), '48291730504');
  await userEvent.type(screen.getByLabelText('CEP'), '01310100');
  await waitFor(() =>
    expect(screen.getByLabelText('Endereço completo')).toHaveValue(
      'Avenida Paulista, Bela Vista, São Paulo - SP',
    ),
  );
  await userEvent.type(screen.getByLabelText('Senha'), 'samurai2077');
  await userEvent.type(screen.getByLabelText('Confirme a senha'), confirmation);
  await userEvent.click(screen.getByRole('button', { name: 'Criar conta' }));
};

const answerRegister = (answer: () => Response) => {
  const sentBodies: unknown[] = [];
  server.use(
    viaCepFound,
    http.post(`${API_URL}/auth/register`, async ({ request }) => {
      sentBodies.push(await request.json());
      return answer();
    }),
  );
  return sentBodies;
};

describe('RegisterForm', () => {
  test('creates the account, without sending the confirmation, and opens the store', async () => {
    const sentBodies = answerRegister(() => HttpResponse.json(buildUser(), { status: 201 }));
    renderForm();

    await fillForm();

    await waitFor(() => expect(screen.getByTestId('location')).toHaveTextContent(/^\/$/));
    expect(sentBodies).toEqual([
      {
        name: 'Judy Alvarez',
        email: 'judy@exemplo.dev',
        cpf: '482.917.305-04',
        phoneNumber: '',
        zipCode: '01310-100',
        address: 'Avenida Paulista, Bela Vista, São Paulo - SP',
        password: 'samurai2077',
      },
    ]);
  });

  test('checks the confirmation before calling the API', async () => {
    const sentBodies = answerRegister(() => HttpResponse.json(buildUser()));
    const { container } = renderForm();

    await fillForm('outra-senha');

    expect(await screen.findByText('As senhas não coincidem')).toBeInTheDocument();
    expect(sentBodies).toEqual([]);
    expect(await findAxeViolations(container)).toEqual([]);
  });

  test('shows why the API refused the account and keeps what was typed', async () => {
    answerRegister(() =>
      HttpResponse.json({ error: 'Já existe uma conta com este e-mail' }, { status: 409 }),
    );
    renderForm();

    await fillForm();

    expect(await screen.findByRole('alert')).toHaveTextContent('Já existe uma conta');
    expect(screen.getByLabelText('E-mail')).toHaveValue('judy@exemplo.dev');
  });
});
