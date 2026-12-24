import { http, HttpResponse } from 'msw';
import { getDb, nextId, saveDb } from '../db/demo-db';
import type { DemoDb, DemoReview } from '../interfaces/demo-db.interface';
import {
  hasPurchased,
  isValidRating,
  MAX_REVIEW_COMMENT_LENGTH,
  ratingSummaryOf,
  refreshInstrumentRating,
} from '../rules/review.rules';
import { apiPath } from '../utils/api-url.utils';
import { apiError, businessRule, notFound } from '../utils/demo-error.utils';
import { toAuthoredReviewResponse, toReviewResponse } from '../utils/mappers.utils';
import { nowIso, readJson, readPagination, toPage } from '../utils/request.utils';
import { requireUser } from '../utils/session.utils';

const REVIEWS_PATH = '/instruments/:instrumentId/reviews';

/** The instrument of the route, if it is in the store (archived ones are not). */
const requireInstrumentId = (db: DemoDb, instrumentIdParam: unknown): number => {
  const instrumentId = Number(instrumentIdParam);
  const instrument = db.instruments.find(
    (storedInstrument) => storedInstrument.id === instrumentId,
  );
  if (!instrument || instrument.archivedAt !== null) {
    throw notFound('INSTRUMENT_NOT_FOUND', 'Instrumento não encontrado');
  }
  return instrumentId;
};

const findOwnReview = (db: DemoDb, userId: string, instrumentId: number) =>
  db.reviews.find((review) => review.userId === userId && review.instrumentId === instrumentId);

/** Body of PUT /me checked as the API's SaveReviewSchema does. */
const readReviewBody = async (request: Request) => {
  const body = await readJson(request);
  const { rating, comment } = body;
  const isCommentValid = comment === undefined || comment === null || typeof comment === 'string';
  const trimmedComment = typeof comment === 'string' ? comment.trim() : '';

  const details = [
    ...(isValidRating(rating) ? [] : [{ field: 'rating', message: 'Escolha de 1 a 5 estrelas' }]),
    ...(isCommentValid && trimmedComment.length <= MAX_REVIEW_COMMENT_LENGTH
      ? []
      : [{ field: 'comment', message: 'Comentário inválido ou longo demais' }]),
  ];
  if (details.length || !isValidRating(rating)) {
    throw apiError(422, 'VALIDATION_ERROR', 'Erro ao validar os dados', details);
  }

  return { rating, comment: trimmedComment || null };
};

const newestFirst = (first: DemoReview, second: DemoReview) =>
  second.createdAt.localeCompare(first.createdAt) || second.id - first.id;

export const reviewHandlers = [
  http.get(apiPath('/reviews/mine'), ({ request }) => {
    const user = requireUser();
    const db = getDb();
    const reviews = db.reviews.filter((review) => review.userId === user.id).sort(newestFirst);
    const page = toPage(reviews, readPagination(new URL(request.url)));

    return HttpResponse.json({
      ...page,
      items: page.items.map((review) => toAuthoredReviewResponse(review, db)),
    });
  }),

  http.get(apiPath(REVIEWS_PATH), ({ request, params }) => {
    const db = getDb();
    const instrumentId = requireInstrumentId(db, params.instrumentId);
    const reviews = db.reviews
      .filter((review) => review.instrumentId === instrumentId)
      .sort(newestFirst);
    const page = toPage(reviews, readPagination(new URL(request.url)));

    return HttpResponse.json({
      summary: ratingSummaryOf(reviews),
      reviews: { ...page, items: page.items.map((review) => toReviewResponse(review, db)) },
    });
  }),

  http.get(apiPath(`${REVIEWS_PATH}/me`), ({ params }) => {
    const user = requireUser();
    const db = getDb();
    const instrumentId = Number(params.instrumentId);
    const review = findOwnReview(db, user.id, instrumentId);

    return HttpResponse.json({
      canReview: hasPurchased(db, user.id, instrumentId),
      review: review ? toReviewResponse(review, db) : null,
    });
  }),

  http.put(apiPath(`${REVIEWS_PATH}/me`), async ({ request, params }) => {
    const user = requireUser();
    const data = await readReviewBody(request);
    const db = getDb();
    const instrumentId = requireInstrumentId(db, params.instrumentId);

    if (!hasPurchased(db, user.id, instrumentId)) {
      throw businessRule('REVIEW_NOT_ALLOWED', 'Só quem comprou este instrumento pode avaliá-lo');
    }

    const existing = findOwnReview(db, user.id, instrumentId);
    const now = nowIso();
    const review: DemoReview = existing
      ? Object.assign(existing, { ...data, updatedAt: now })
      : { id: nextId(), instrumentId, userId: user.id, ...data, createdAt: now, updatedAt: now };
    if (!existing) db.reviews.push(review);

    refreshInstrumentRating(db, instrumentId);
    saveDb();
    return HttpResponse.json(toReviewResponse(review, db), { status: existing ? 200 : 201 });
  }),

  http.delete(apiPath(`${REVIEWS_PATH}/me`), ({ params }) => {
    const user = requireUser();
    const db = getDb();
    const instrumentId = Number(params.instrumentId);
    const review = findOwnReview(db, user.id, instrumentId);
    if (!review) throw notFound('REVIEW_NOT_FOUND', 'Avaliação não encontrada');

    db.reviews = db.reviews.filter((storedReview) => storedReview.id !== review.id);
    refreshInstrumentRating(db, instrumentId);
    saveDb();
    return new HttpResponse(null, { status: 204 });
  }),
];
