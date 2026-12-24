import request from 'supertest';
import { beforeEach, describe, expect, test } from 'vitest';
import { createInstrument, signIn } from './factories.ts';
import { API, app, imageStorage, resetDatabase } from './test-app.ts';

const PNG_BYTES = Buffer.from('89504e470d0a1a0a', 'hex');

describe('Catalog', () => {
  beforeEach(resetDatabase);

  test('lists with filters, search and sorting', async () => {
    await createInstrument({ name: 'Guitarra Fender Strat', price: 9000, brand: 'Fender' });
    await createInstrument({ name: 'Guitarra Tagima T-635', price: 1200, brand: 'Tagima' });
    await createInstrument({
      name: 'Contrabaixo Fender Jazz',
      price: 7000,
      category: 'CONTRABAIXO',
    });

    const guitars = await request(app)
      .get(`${API}/instruments?category=guitarra&sort=price_asc`)
      .expect(200);
    expect(guitars.body.items.map((item: { brand: string }) => item.brand)).toEqual([
      'Tagima',
      'Fender',
    ]);

    const search = await request(app).get(`${API}/instruments?search=jazz`).expect(200);
    expect(search.body.total).toBe(1);

    const priced = await request(app)
      .get(`${API}/instruments?minPrice=5000&maxPrice=8000`)
      .expect(200);
    expect(priced.body.items).toHaveLength(1);
    expect(priced.body.items[0].price).toBe(7000);
  });

  test('offers the brands and price range for the filters', async () => {
    await createInstrument({ price: 1200, brand: 'Tagima' });
    await createInstrument({ price: 9000, brand: 'Fender' });
    await createInstrument({ price: 99999, brand: 'Gibson', archived: true });

    const { body } = await request(app).get(`${API}/instruments/facets`).expect(200);

    expect(body).toEqual({ brands: ['Fender', 'Tagima'], minPrice: 1200, maxPrice: 9000 });
  });

  test('shows the Pix price and the card installments of each instrument', async () => {
    const instrument = await createInstrument({ price: 1000 });

    const { body } = await request(app).get(`${API}/instruments/${instrument.id}`).expect(200);

    expect(body).toMatchObject({ price: 1000, pixPrice: 900, maxInstallments: 10 });
  });

  test('paginates without repeating items', async () => {
    for (let index = 0; index < 5; index++) await createInstrument({ price: 1000 });

    const first = await request(app).get(`${API}/instruments?limit=3&sort=price_asc`).expect(200);
    const second = await request(app)
      .get(`${API}/instruments?limit=3&page=2&sort=price_asc`)
      .expect(200);
    const ids = [...first.body.items, ...second.body.items].map((item: { id: number }) => item.id);

    expect(new Set(ids).size).toBe(5);
    expect(first.body).toMatchObject({ total: 5, lastPage: 2, hasNextPage: true });
    expect(second.body.hasNextPage).toBe(false);
  });

  test('finds an instrument by slug or id and hides archived ones', async () => {
    const instrument = await createInstrument({ name: 'Violão Giannini Clássico' });
    const archived = await createInstrument({ archived: true });

    const bySlug = await request(app)
      .get(`${API}/instruments/violao-giannini-classico`)
      .expect(200);
    expect(bySlug.body).toMatchObject({
      id: instrument.id,
      image: expect.stringContaining('https://'),
    });

    await request(app).get(`${API}/instruments/${instrument.id}`).expect(200);
    await request(app).get(`${API}/instruments/${archived.id}`).expect(404);

    const list = await request(app).get(`${API}/instruments`).expect(200);
    expect(list.body.total).toBe(1);
  });

  test('lets only admins manage the catalog', async () => {
    const payload = {
      name: 'Guitarra Gibson Les Paul',
      brand: 'Gibson',
      price: 21999.9,
      stringNum: 6,
      stock: 3,
      category: 'guitarra',
      specs: { Corpo: 'Mogno', Captadores: 'Humbucker' },
    };

    await request(app).post(`${API}/instruments`).send(payload).expect(401);
    const { session: customer } = await signIn();
    await customer.post(`${API}/instruments`).send(payload).expect(403);

    const { session: admin } = await signIn({ role: 'ADMIN_ROLE' });
    const created = await admin.post(`${API}/instruments`).send(payload).expect(201);
    expect(created.body).toMatchObject({
      slug: 'guitarra-gibson-les-paul',
      category: 'GUITARRA',
      price: 21999.9,
      specs: { Corpo: 'Mogno' },
    });

    await admin.post(`${API}/instruments`).send(payload).expect(409);

    const updated = await admin
      .put(`${API}/instruments/${created.body.id}`)
      .send({ price: 19999, stock: 10 })
      .expect(200);
    expect(updated.body).toMatchObject({ price: 19999, stock: 10 });

    await admin.delete(`${API}/instruments/${created.body.id}`).expect(200);
    await request(app).get(`${API}/instruments/${created.body.id}`).expect(404);
    await admin.post(`${API}/instruments/${created.body.id}/restore`).expect(200);
  });

  test('validates instrument data with field messages', async () => {
    const { session: admin } = await signIn({ role: 'ADMIN_ROLE' });
    const { body } = await admin.post(`${API}/instruments`).send({ name: 'Teste' }).expect(422);
    expect(body.details.map((detail: { message: string }) => detail.message)).toEqual(
      expect.arrayContaining([
        'Price is required',
        'stringNum is required',
        'Category is required',
      ]),
    );
  });

  test('uploads gallery images for admins', async () => {
    const instrument = await createInstrument();
    const { session: admin } = await signIn({ role: 'ADMIN_ROLE' });

    const { body } = await admin
      .post(`${API}/instruments/${instrument.id}/images`)
      .attach('image', PNG_BYTES, { filename: 'foto.png', contentType: 'image/png' })
      .expect(201);

    expect(body.images).toHaveLength(2);
    expect(imageStorage.uploads).toEqual([{ folder: 'instruments', size: PNG_BYTES.length }]);
  });

  test('shows archived instruments to admins only', async () => {
    const forSale = await createInstrument();
    const archived = await createInstrument({ archived: true });
    const { session: admin } = await signIn({ role: 'ADMIN_ROLE' });
    const { session: customer } = await signIn();

    const onlyArchived = await admin.get(`${API}/instruments?archived=only`).expect(200);
    expect(onlyArchived.body.items).toEqual([
      expect.objectContaining({ id: archived.id, archived: true }),
    ]);
    const everything = await admin.get(`${API}/instruments?archived=include`).expect(200);
    expect(everything.body.total).toBe(2);
    await admin.get(`${API}/instruments/${archived.id}`).expect(200);

    const asCustomer = await customer.get(`${API}/instruments?archived=only`).expect(200);
    expect(asCustomer.body.items).toEqual([expect.objectContaining({ id: forSale.id })]);
    await customer.get(`${API}/instruments/${archived.id}`).expect(404);
    const asGuest = await request(app).get(`${API}/instruments?archived=include`).expect(200);
    expect(asGuest.body.total).toBe(1);
  });

  test('removes gallery images for admins', async () => {
    const instrument = await createInstrument();
    const other = await createInstrument();
    const { session: admin } = await signIn({ role: 'ADMIN_ROLE' });
    const { session: customer } = await signIn();
    const { body: withTwo } = await admin
      .post(`${API}/instruments/${instrument.id}/images`)
      .attach('image', PNG_BYTES, { filename: 'foto.png', contentType: 'image/png' })
      .expect(201);
    const [cover, added] = withTwo.images;

    await customer.delete(`${API}/instruments/${instrument.id}/images/${added.id}`).expect(403);
    await admin.delete(`${API}/instruments/${other.id}/images/${added.id}`).expect(404);

    const { body } = await admin
      .delete(`${API}/instruments/${instrument.id}/images/${cover.id}`)
      .expect(200);
    expect(body.images).toEqual([expect.objectContaining({ id: added.id })]);
    expect(body.image).toBe(added.url);
  });

  test('refuses names that cannot have their own page', async () => {
    const { session: admin } = await signIn({ role: 'ADMIN_ROLE' });
    const payload = { brand: 'Fender', price: 900, stringNum: 6, stock: 1, category: 'guitarra' };
    await admin
      .post(`${API}/instruments`)
      .send({ ...payload, name: 'Strat!' })
      .expect(201);

    await admin
      .post(`${API}/instruments`)
      .send({ ...payload, name: 'Strat?' })
      .expect(409);
    for (const name of ['!!!', '335']) {
      const { body } = await admin
        .post(`${API}/instruments`)
        .send({ ...payload, name })
        .expect(400);
      expect(body.code).toBe('INVALID_NAME');
    }
  });

  test('answers numbers too large for the database without failing', async () => {
    const { session: admin } = await signIn({ role: 'ADMIN_ROLE' });
    const instrument = await createInstrument();

    await request(app).get(`${API}/instruments/99999999999`).expect(404);
    await request(app).get(`${API}/instruments/99999999999/reviews`).expect(422);
    await request(app).get(`${API}/instruments?page=99999999999999`).expect(422);
    for (const data of [{ price: 1e9 }, { stock: 1e10 }, { stringNum: 1e10 }]) {
      await admin.put(`${API}/instruments/${instrument.id}`).send(data).expect(422);
    }
  });

  test('refuses a file that only claims to be an image', async () => {
    const instrument = await createInstrument();
    const { session: admin } = await signIn({ role: 'ADMIN_ROLE' });

    const { body } = await admin
      .post(`${API}/instruments/${instrument.id}/images`)
      .attach('image', Buffer.from('<script>'), { filename: 'foto.png', contentType: 'image/png' })
      .expect(400);
    expect(body.code).toBe('INVALID_IMAGE');
  });
});
