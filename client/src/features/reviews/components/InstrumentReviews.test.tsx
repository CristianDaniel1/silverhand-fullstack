import { screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { http, HttpResponse } from 'msw';
import { describe, expect, test } from 'vitest';
import { Toaster } from '@/shared/components/ui/Toaster';
import { API_URL, server } from '@/shared/testing/msw/server';
import { renderWithProviders } from '@/shared/testing/render';
import type { InstrumentReviewsPage, MyReview, Review } from '../interfaces/review.interface';
import { InstrumentReviews } from './InstrumentReviews';

const INSTRUMENT_ID = 7;
const REVIEWS_URL = `${API_URL}/instruments/${INSTRUMENT_ID}/reviews`;

const REVIEW: Review = {
  id: 1,
  rating: 5,
  comment: 'Timbre absurdo.',
  authorName: 'Kerry E.',
  createdAt: '2026-11-01T12:00:00.000Z',
  updatedAt: '2026-11-01T12:00:00.000Z',
};

const reviewsPage = (reviews: Review[]): InstrumentReviewsPage => ({
  summary: {
    average: reviews.length ? 5 : 0,
    count: reviews.length,
    distribution: [5, 4, 3, 2, 1].map((rating) => ({
      rating,
      count: reviews.filter((review) => review.rating === rating).length,
    })),
  },
  reviews: {
    items: reviews,
    page: 1,
    limit: 5,
    total: reviews.length,
    lastPage: 1,
    hasNextPage: false,
    hasPreviousPage: false,
  },
});

const serveReviews = (reviews: Review[], myReview?: MyReview) =>
  server.use(
    http.get(REVIEWS_URL, () => HttpResponse.json(reviewsPage(reviews))),
    http.get(`${REVIEWS_URL}/me`, () => HttpResponse.json(myReview)),
  );

describe('InstrumentReviews', () => {
  test('shows the summary and the reviews, and asks visitors to sign in', async () => {
    serveReviews([REVIEW]);
    renderWithProviders(<InstrumentReviews instrumentId={INSTRUMENT_ID} isSignedIn={false} />, {
      route: '/instrumentos/guitarra',
    });

    expect(await screen.findByText('Timbre absurdo.')).toBeInTheDocument();
    expect(screen.getByText('1 avaliação')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Entrar para avaliar' })).toHaveAttribute(
      'href',
      '/login?voltar=%2Finstrumentos%2Fguitarra%23avaliacoes',
    );
  });

  test('says there are no reviews yet', async () => {
    serveReviews([]);
    renderWithProviders(<InstrumentReviews instrumentId={INSTRUMENT_ID} isSignedIn={false} />);

    expect(await screen.findByText('Nenhuma avaliação ainda.')).toBeInTheDocument();
  });

  test('explains that only buyers can review', async () => {
    serveReviews([REVIEW], { canReview: false, review: null });
    renderWithProviders(<InstrumentReviews instrumentId={INSTRUMENT_ID} isSignedIn />);

    expect(await screen.findByText(/Só quem comprou este instrumento/)).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: 'Publicar avaliação' })).not.toBeInTheDocument();
  });

  test('lets a buyer publish a review', async () => {
    let sentBody: unknown;
    serveReviews([], { canReview: true, review: null });
    server.use(
      http.put(`${REVIEWS_URL}/me`, async ({ request }) => {
        sentBody = await request.json();
        return HttpResponse.json(
          { ...REVIEW, rating: 4, comment: 'Braço confortável.' },
          {
            status: 201,
          },
        );
      }),
    );
    renderWithProviders(<InstrumentReviews instrumentId={INSTRUMENT_ID} isSignedIn />);

    await userEvent.click(await screen.findByRole('button', { name: 'Publicar avaliação' }));
    expect(await screen.findByText('Escolha de 1 a 5 estrelas')).toBeInTheDocument();

    await userEvent.click(screen.getByRole('radio', { name: '4 estrelas, Bom' }));
    await userEvent.type(screen.getByLabelText('Comentário (opcional)'), 'Braço confortável.');
    await userEvent.click(screen.getByRole('button', { name: 'Publicar avaliação' }));

    await waitFor(() => expect(sentBody).toEqual({ rating: 4, comment: 'Braço confortável.' }));
  });

  test('says the review was updated after editing it', async () => {
    serveReviews([REVIEW], { canReview: true, review: REVIEW });
    server.use(http.put(`${REVIEWS_URL}/me`, () => HttpResponse.json(REVIEW)));
    renderWithProviders(
      <>
        <Toaster />
        <InstrumentReviews instrumentId={INSTRUMENT_ID} isSignedIn />
      </>,
    );

    await userEvent.click(await screen.findByRole('button', { name: 'Editar' }));
    await userEvent.click(screen.getByRole('button', { name: 'Salvar alterações' }));

    expect(await screen.findByText('Avaliação atualizada')).toBeInTheDocument();
  });

  test('shows an error with a retry when the reviews do not load', async () => {
    server.use(http.get(REVIEWS_URL, () => HttpResponse.json({}, { status: 500 })));
    renderWithProviders(<InstrumentReviews instrumentId={INSTRUMENT_ID} isSignedIn={false} />);

    expect(await screen.findByText('Não foi possível carregar as avaliações')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /tentar/i })).toBeInTheDocument();
  });
});
