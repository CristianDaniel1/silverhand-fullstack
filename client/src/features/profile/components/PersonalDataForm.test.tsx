import { screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { http, HttpResponse } from 'msw';
import { describe, expect, test } from 'vitest';
import { buildUser } from '@/shared/testing/fixtures';
import { API_URL, server } from '@/shared/testing/msw/server';
import { renderWithProviders } from '@/shared/testing/render';
import { PersonalDataForm } from './PersonalDataForm';

const user = buildUser({ name: 'Johnny Silverhand', phoneNumber: '11999998888' });

const acceptUpdates = () => {
  const sentNames: unknown[] = [];
  server.use(
    http.put(`${API_URL}/users/${user.id}`, async ({ request }) => {
      const body = (await request.json()) as { name: string };
      sentNames.push(body.name);
      return HttpResponse.json({ ...user, name: body.name });
    }),
  );
  return sentNames;
};

const changeName = async (name: string) => {
  await userEvent.clear(screen.getByLabelText('Nome completo'));
  await userEvent.type(screen.getByLabelText('Nome completo'), name);
};

describe('PersonalDataForm', () => {
  test('starts from the saved data, with masks, and only saves changes', () => {
    renderWithProviders(<PersonalDataForm user={user} />);

    expect(screen.getByLabelText('CPF')).toHaveValue('123.456.789-42');
    expect(screen.getByLabelText('Telefone (opcional)')).toHaveValue('(11) 99999-8888');
    expect(screen.getByRole('button', { name: 'Salvar dados' })).toBeDisabled();
  });

  test('undoes the changes and keeps working afterwards', async () => {
    const sentNames = acceptUpdates();
    renderWithProviders(<PersonalDataForm user={user} />);

    await changeName('Outro Nome');
    await userEvent.click(screen.getByRole('button', { name: 'Desfazer' }));
    expect(screen.getByLabelText('Nome completo')).toHaveValue('Johnny Silverhand');

    await changeName('Robert Linder');
    await userEvent.click(screen.getByRole('button', { name: 'Salvar dados' }));
    await waitFor(() => expect(sentNames).toEqual(['Robert Linder']));
  });

  test('saves twice in a row', async () => {
    const sentNames = acceptUpdates();
    renderWithProviders(<PersonalDataForm user={user} />);
    const saveButton = screen.getByRole('button', { name: 'Salvar dados' });

    await changeName('Robert Linder');
    await userEvent.click(saveButton);
    await waitFor(() => expect(saveButton).toBeDisabled());
    await waitFor(() => expect(saveButton).not.toHaveAttribute('aria-busy'));

    await changeName('Kerry Eurodyne');
    await userEvent.click(saveButton);
    await waitFor(() => expect(sentNames).toEqual(['Robert Linder', 'Kerry Eurodyne']));
  });

  test('explains an invalid field without calling the API', async () => {
    const sentNames = acceptUpdates();
    renderWithProviders(<PersonalDataForm user={user} />);

    await changeName('Jo');
    await userEvent.click(screen.getByRole('button', { name: 'Salvar dados' }));

    expect(await screen.findByText('Nome precisa ter pelo menos 4 caracteres')).toBeInTheDocument();
    expect(sentNames).toEqual([]);
  });
});
