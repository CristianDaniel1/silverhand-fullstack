import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { http, HttpResponse } from 'msw';
import { describe, expect, test } from 'vitest';
import { buildUser } from '@/shared/testing/fixtures';
import { API_URL, server } from '@/shared/testing/msw/server';
import { renderWithProviders } from '@/shared/testing/render';
import { ProfilePage } from './ProfilePage';

const EMPTY_PAGE = {
  items: [],
  page: 1,
  limit: 50,
  total: 0,
  lastPage: 1,
  hasNextPage: false,
  hasPreviousPage: false,
};

describe('ProfilePage', () => {
  test('offers a retry when the session does not load', async () => {
    let isApiDown = true;
    server.use(
      http.get(`${API_URL}/auth/check`, () =>
        isApiDown ? HttpResponse.json({}, { status: 500 }) : HttpResponse.json(buildUser()),
      ),
      http.get(`${API_URL}/orders/mine`, () => HttpResponse.json(EMPTY_PAGE)),
      http.get(`${API_URL}/reviews/mine`, () => HttpResponse.json(EMPTY_PAGE)),
    );
    renderWithProviders(<ProfilePage />);

    expect(await screen.findByText('Não foi possível carregar sua conta.')).toBeInTheDocument();

    isApiDown = false;
    await userEvent.click(screen.getByRole('button', { name: 'Tentar de novo' }));

    expect(await screen.findByRole('heading', { name: 'Olá, Cristian' })).toBeInTheDocument();
  });
});
