import { beforeEach, describe, expect, test } from 'vitest';
import { createInstrument, createPurchase, signIn } from './factories.ts';
import { agent, API, resetDatabase } from './test-app.ts';

const reviewsPath = (instrumentId: number) => `${API}/instruments/${instrumentId}/reviews`;

describe('Reviews', () => {
  beforeEach(resetDatabase);

  test('lists reviews publicly with an empty summary at first', async () => {
    const guitar = await createInstrument();

    const { body } = await agent().get(reviewsPath(guitar.id)).expect(200);
    expect(body.summary).toEqual({
      average: 0,
      count: 0,
      distribution: [5, 4, 3, 2, 1].map((rating) => ({ rating, count: 0 })),
    });
    expect(body.reviews).toMatchObject({ items: [], total: 0, hasNextPage: false });

    await agent().get(reviewsPath(9999)).expect(404);
  });

  test('requires a session to read or write your own review', async () => {
    const guitar = await createInstrument();

    await agent()
      .get(`${reviewsPath(guitar.id)}/me`)
      .expect(401);
    await agent()
      .put(`${reviewsPath(guitar.id)}/me`)
      .send({ rating: 5 })
      .expect(401);
  });

  test('only lets customers with a paid order review the instrument', async () => {
    const { user, session } = await signIn();
    const guitar = await createInstrument();

    const before = await session.get(`${reviewsPath(guitar.id)}/me`).expect(200);
    expect(before.body).toEqual({ canReview: false, review: null });

    await createPurchase(user.id, guitar, 'PENDING_PAYMENT');
    const { body } = await session
      .put(`${reviewsPath(guitar.id)}/me`)
      .send({ rating: 5 })
      .expect(422);
    expect(body.code).toBe('REVIEW_NOT_ALLOWED');

    await createPurchase(user.id, guitar, 'PAID');
    const after = await session.get(`${reviewsPath(guitar.id)}/me`).expect(200);
    expect(after.body.canReview).toBe(true);
  });

  test('creates, edits and deletes the review, keeping the instrument rating in step', async () => {
    const { user, session } = await signIn();
    const other = await signIn();
    const guitar = await createInstrument();
    await createPurchase(user.id, guitar);
    await createPurchase(other.user.id, guitar);

    const created = await session
      .put(`${reviewsPath(guitar.id)}/me`)
      .send({ rating: 4, comment: '  Timbre encorpado.  ' })
      .expect(201);
    expect(created.body).toMatchObject({ rating: 4, comment: 'Timbre encorpado.' });
    expect(created.body.authorName).toMatch(/^Cliente \d\.$/);

    await other.session
      .put(`${reviewsPath(guitar.id)}/me`)
      .send({ rating: 5 })
      .expect(201);

    const edited = await session
      .put(`${reviewsPath(guitar.id)}/me`)
      .send({ rating: 2, comment: '   ' })
      .expect(200);
    expect(edited.body).toMatchObject({ id: created.body.id, rating: 2, comment: null });

    const list = await agent().get(reviewsPath(guitar.id)).expect(200);
    expect(list.body.summary).toMatchObject({ average: 3.5, count: 2 });
    // Newest first by creation date: editing a review does not move it up.
    const ratings = list.body.reviews.items.map((review: { rating: number }) => review.rating);
    expect(ratings).toEqual([5, 2]);

    const instrument = await agent().get(`${API}/instruments/${guitar.id}`).expect(200);
    expect(instrument.body.rating).toEqual({ average: 3.5, count: 2 });

    await session.delete(`${reviewsPath(guitar.id)}/me`).expect(204);
    await session.delete(`${reviewsPath(guitar.id)}/me`).expect(404);

    const afterDelete = await agent().get(`${API}/instruments/${guitar.id}`).expect(200);
    expect(afterDelete.body.rating).toEqual({ average: 5, count: 1 });
  });

  test('validates the rating and the comment', async () => {
    const { user, session } = await signIn();
    const guitar = await createInstrument();
    await createPurchase(user.id, guitar);

    for (const body of [{}, { rating: 0 }, { rating: 6 }, { rating: 3.5 }]) {
      await session
        .put(`${reviewsPath(guitar.id)}/me`)
        .send(body)
        .expect(422);
    }
    await session
      .put(`${reviewsPath(guitar.id)}/me`)
      .send({ rating: 5, comment: 'a'.repeat(1001) })
      .expect(422);
  });

  test('lists the reviews of the signed-in user with their instruments', async () => {
    const { user, session } = await signIn();
    const guitar = await createInstrument({ name: 'Guitarra Avaliada' });
    await createPurchase(user.id, guitar);
    await agent().get(`${API}/reviews/mine`).expect(401);

    const empty = await session.get(`${API}/reviews/mine`).expect(200);
    expect(empty.body).toMatchObject({ items: [], total: 0 });

    await session
      .put(`${reviewsPath(guitar.id)}/me`)
      .send({ rating: 5 })
      .expect(201);
    const { body } = await session.get(`${API}/reviews/mine`).expect(200);
    expect(body.items).toEqual([
      expect.objectContaining({
        rating: 5,
        comment: null,
        instrument: {
          id: guitar.id,
          slug: 'guitarra-avaliada',
          name: 'Guitarra Avaliada',
          image: 'https://images.test/guitarra-avaliada.webp',
        },
      }),
    ]);
  });
});
