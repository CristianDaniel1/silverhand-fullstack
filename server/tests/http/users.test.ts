import request from 'supertest';
import { beforeEach, describe, expect, test } from 'vitest';
import { createInstrument, createUser, DEFAULT_PASSWORD, signIn } from './factories.ts';
import { API, app, imageStorage, prisma, resetDatabase } from './test-app.ts';

const PNG_BYTES = Buffer.from('89504e470d0a1a0a', 'hex');

describe('Users', () => {
  beforeEach(resetDatabase);

  test('lets users read themselves but not others; admins read anyone', async () => {
    const { user, session } = await signIn();
    const other = await createUser();

    const me = await session.get(`${API}/users/${user.id}`).expect(200);
    expect(me.body).not.toHaveProperty('password');
    await session.get(`${API}/users/${other.id}`).expect(403);

    const { session: admin } = await signIn({ role: 'ADMIN_ROLE' });
    await admin.get(`${API}/users/${other.id}`).expect(200);
    const list = await admin
      .get(`${API}/users?search=${encodeURIComponent(other.email)}`)
      .expect(200);
    expect(list.body.total).toBe(1);
  });

  test('updates the profile without accepting a role or password', async () => {
    const { user, session } = await signIn();

    const { body } = await session
      .put(`${API}/users/${user.id}`)
      .send({
        name: 'Nome Novo',
        address: 'Rua Nova, 77',
        role: 'ADMIN_ROLE',
        password: 'hackeada',
      })
      .expect(200);

    expect(body).toMatchObject({ name: 'Nome Novo', address: 'Rua Nova, 77', role: 'USER_ROLE' });
    await request(app)
      .post(`${API}/auth/login`)
      .send({ email: user.email, password: DEFAULT_PASSWORD })
      .expect(200);
  });

  test("refuses another account's e-mail and editing other users", async () => {
    const { user, session } = await signIn();
    const other = await createUser();

    await session.put(`${API}/users/${user.id}`).send({ email: other.email }).expect(409);
    await session.put(`${API}/users/${other.id}`).send({ name: 'Invasor' }).expect(403);
  });

  test('changes the password only with the current one', async () => {
    const { user, session } = await signIn();

    const wrong = await session
      .patch(`${API}/users/${user.id}/password`)
      .send({ currentPassword: 'errada', newPassword: 'nova-senha-123' })
      .expect(400);
    expect(wrong.body.code).toBe('INVALID_PASSWORD');

    await session
      .patch(`${API}/users/${user.id}/password`)
      .send({ currentPassword: DEFAULT_PASSWORD, newPassword: 'nova-senha-123' })
      .expect(200);
    await request(app)
      .post(`${API}/auth/login`)
      .send({ email: user.email, password: 'nova-senha-123' })
      .expect(200);
  });

  test('uploads a profile picture as multipart and rejects other file types', async () => {
    const { user, session } = await signIn();

    const { body } = await session
      .put(`${API}/users/${user.id}/profile-picture`)
      .attach('image', PNG_BYTES, { filename: 'eu.png', contentType: 'image/png' })
      .expect(200);
    expect(body.profilePic).toBe('https://images.test/profiles/1.png');
    expect(imageStorage.uploads).toHaveLength(1);

    const invalid = await session
      .put(`${API}/users/${user.id}/profile-picture`)
      .attach('image', Buffer.from('%PDF'), { filename: 'doc.pdf', contentType: 'application/pdf' })
      .expect(400);
    expect(invalid.body.code).toBe('INVALID_IMAGE');
  });

  test('changes roles only through admins, never their own', async () => {
    const { session: admin, user: adminUser } = await signIn({ role: 'ADMIN_ROLE' });
    const { user: customer, session: customerSession } = await signIn();

    await customerSession
      .patch(`${API}/users/${customer.id}/role`)
      .send({ role: 'ADMIN_ROLE' })
      .expect(403);
    const promoted = await admin
      .patch(`${API}/users/${customer.id}/role`)
      .send({ role: 'ADMIN_ROLE' })
      .expect(200);
    expect(promoted.body.role).toBe('ADMIN_ROLE');
    await admin.patch(`${API}/users/${adminUser.id}/role`).send({ role: 'USER_ROLE' }).expect(422);
  });

  test('creates users with a hashed password through admins', async () => {
    const { session: admin } = await signIn({ role: 'ADMIN_ROLE' });
    const { body } = await admin
      .post(`${API}/users`)
      .send({
        name: 'Kerry Eurodyne',
        email: 'kerry@silverhand.test',
        cpf: '11122233344',
        password: 'samurai-2077',
        zipCode: '01311000',
        address: 'Rua dos Samurais, 77',
        role: 'ADMIN_ROLE',
      })
      .expect(201);

    expect(body).not.toHaveProperty('password');
    const stored = await prisma.user.findUniqueOrThrow({ where: { id: body.id } });
    expect(stored.password).not.toBe('samurai-2077');
  });

  test('deletes accounts without orders only', async () => {
    const { user, session } = await signIn();
    await session.delete(`${API}/users/${user.id}`).expect(204);

    const { user: buyer, session: buyerSession } = await signIn();
    const instrument = await createInstrument();
    await buyerSession.post(`${API}/cart/items`).send({ instrumentId: instrument.id }).expect(201);
    await buyerSession.post(`${API}/orders`).send({ paymentMethod: 'PIX' }).expect(201);
    const { body } = await buyerSession.delete(`${API}/users/${buyer.id}`).expect(409);
    expect(body.code).toBe('USER_HAS_ORDERS');
  });

  test('keeps admins from deleting their own account', async () => {
    const { user, session } = await signIn({ role: 'ADMIN_ROLE' });
    const { body } = await session.delete(`${API}/users/${user.id}`).expect(422);
    expect(body.code).toBe('OWN_ADMIN_ACCOUNT');
  });
});
