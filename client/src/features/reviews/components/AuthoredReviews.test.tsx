import { screen } from '@testing-library/react';
import { http, HttpResponse } from 'msw';
import { describe, expect, test } from 'vitest';
import type { Page } from '@/shared/interfaces/page.interface';
import { API_URL, server } from '@/shared/testing/msw/server';
import { renderWithProviders } from '@/shared/testing/render';
import type { AuthoredReview } from '../interfaces/review.interface';
import { AuthoredReviews } from './AuthoredReviews';

const REVIEW: AuthoredReview = {
  id: 3,
  rating: 4,
  comment: 'Braço confortável.',
  createdAt: '2026-11-01T12:00:00.000Z',
  updatedAt: '2026-11-01T12:00:00.000Z',
  instrument: { id: 7, slug: 'guitarra-teste', name: 'Guitarra Teste', image: null },
};

const servePage = (items: AuthoredReview[]) => {
  const page: Page<AuthoredReview> = {
    items,
    page: 1,
    limit: 5,
    total: items.length,
    lastPage: 1,
    hasNextPage: false,
    hasPreviousPage: false,
  };
  server.use(http.get(`${API_URL}/reviews/mine`, () => HttpResponse.json(page)));
};

describe('AuthoredReviews', () => {
  test('lists the reviews with a link to edit each one on its product page', async () => {
    servePage([REVIEW]);
    renderWithProviders(<AuthoredReviews />);

    expect(await screen.findByRole('link', { name: 'Guitarra Teste' })).toHaveAttribute(
      'href',
      '/instrumentos/guitarra-teste',
    );
    expect(screen.getByRole('img', { name: 'Nota 4,0 de 5' })).toBeInTheDocument();
    expect(
      screen.getByRole('link', { name: 'Editar na página do produto: Guitarra Teste' }),
    ).toHaveAttribute('href', '/instrumentos/guitarra-teste#avaliacoes');
  });

  test('explains where reviews come from when there are none', async () => {
    servePage([]);
    renderWithProviders(<AuthoredReviews />);

    expect(await screen.findByRole('heading', { name: 'Nenhuma avaliação ainda' })).toBeVisible();
    expect(screen.getByRole('link', { name: 'Ver meus pedidos' })).toBeInTheDocument();
  });
});
