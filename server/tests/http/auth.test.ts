import request from 'supertest';
import { beforeEach, describe, expect, test } from 'vitest';
import { createUser, DEFAULT_PASSWORD, signIn } from './factories.ts';
import { agent, API, app, mailer, prisma, resetDatabase } from './test-app.ts';

const registration = {
  name: 'Johnny Silverhand',
  email: 'Johnny@SilverHand.test',
  cpf: '123.456.789-01',
  phoneNumber: '(11) 98765-4321',
  password: DEFAULT_PASSWORD,
  zipCode: '01311-000',
  address: 'Av. Paulista, 1000',
};

const cookieNames = (response: request.Response) =>
  ([response.headers['set-cookie'] ?? []] as string[][])
    .flat()
    .map((cookie) => cookie.split('=')[0]);

/** The "refresh_token=…" pair from a response, ready for a Cookie header. */
const refreshCookie = (response: request.Response) => {
  const cookies = ([response.headers['set-cookie'] ?? []] as string[][]).flat();
  const cookie = cookies.find((value) => value.startsWith('refresh_token='));
  if (!cookie) throw new Error('refresh_token cookie not set');
  return cookie.split(';')[0] ?? '';
};

describe('Authentication', () => {
  beforeEach(resetDatabase);

  test('registers a customer, normalizing the fields, and signs in', async () => {
    const session = agent();
    const response = await session.post(`${API}/auth/register`).send(registration).expect(201);

    expect(response.body).toMatchObject({
      email: 'johnny@silverhand.test',
      cpf: '12345678901',
      zipCode: '01311000',
      role: 'USER_ROLE',
    });
    expect(response.body).not.toHaveProperty('password');
    expect(cookieNames(response)).toEqual(
      expect.arrayContaining(['access_token', 'refresh_token']),
    );

    await session.get(`${API}/auth/check`).expect(200);
  });

  test('ignores a role sent at registration', async () => {
    const { body } = await request(app)
      .post(`${API}/auth/register`)
      .send({ ...registration, role: 'ADMIN_ROLE' })
      .expect(201);
    expect(body.role).toBe('USER_ROLE');
  });

  test('refuses a duplicated e-mail or CPF', async () => {
    await request(app).post(`${API}/auth/register`).send(registration).expect(201);
    const { body } = await request(app)
      .post(`${API}/auth/register`)
      .send({ ...registration, cpf: '99999999999' })
      .expect(409);
    expect(body.error).toBe('Já existe uma conta com este e-mail');
  });

  test('answers wrong e-mail and wrong password the same way', async () => {
    const user = await createUser();
    const wrongPassword = await request(app)
      .post(`${API}/auth/login`)
      .send({ email: user.email, password: 'senha-errada' })
      .expect(401);
    const unknownEmail = await request(app)
      .post(`${API}/auth/login`)
      .send({ email: 'ninguem@silverhand.test', password: 'senha-errada' })
      .expect(401);

    expect(wrongPassword.body).toEqual(unknownEmail.body);
  });

  test('rotates the refresh token and treats reusing an old one as theft', async () => {
    const user = await createUser();
    const login = await request(app)
      .post(`${API}/auth/login`)
      .send({ email: user.email, password: DEFAULT_PASSWORD })
      .expect(200);
    const firstToken = refreshCookie(login);

    const refreshed = await request(app)
      .post(`${API}/auth/refresh`)
      .set('Cookie', firstToken)
      .expect(204);
    const secondToken = refreshCookie(refreshed);
    expect(secondToken).not.toBe(firstToken);

    // Replaying the rotated token revokes every session, including the legitimate new one.
    await request(app).post(`${API}/auth/refresh`).set('Cookie', firstToken).expect(401);
    await request(app).post(`${API}/auth/refresh`).set('Cookie', secondToken).expect(401);
    expect(await prisma.session.count({ where: { revokedAt: null } })).toBe(0);
  });

  test('rejects refreshing without a session', async () => {
    const { body } = await request(app).post(`${API}/auth/refresh`).expect(401);
    expect(body.code).toBe('INVALID_SESSION');
  });

  test('logs out even with an expired session and ends the refresh token', async () => {
    const { session } = await signIn();
    await session.post(`${API}/auth/logout`).expect(200);

    expect(await prisma.session.count({ where: { revokedAt: null } })).toBe(0);
    await session.post(`${API}/auth/refresh`).expect(401);
    await request(app).post(`${API}/auth/logout`).expect(200);
  });

  test('resets the password through the e-mailed link, once', async () => {
    const { user, session } = await signIn();

    await request(app)
      .post(`${API}/auth/request-password-reset`)
      .send({ email: user.email })
      .expect(200);
    const token = mailer.lastResetToken();
    expect(token).toBeDefined();
    expect(mailer.sent.at(-1)?.html).toContain('http://localhost:5173/reset-senha?token=');

    await request(app)
      .post(`${API}/auth/reset-password`)
      .send({ token, newPassword: 'nova-senha-456' })
      .expect(200);

    // Old sessions are ended, the new password works and the link is single-use.
    await session.post(`${API}/auth/refresh`).expect(401);
    await request(app)
      .post(`${API}/auth/login`)
      .send({ email: user.email, password: 'nova-senha-456' })
      .expect(200);
    const reused = await request(app)
      .post(`${API}/auth/reset-password`)
      .send({ token, newPassword: 'outra-senha-789' })
      .expect(400);
    expect(reused.body.code).toBe('INVALID_RESET_TOKEN');
  });

  test('does not reveal whether an e-mail is registered', async () => {
    const { body } = await request(app)
      .post(`${API}/auth/request-password-reset`)
      .send({ email: 'ninguem@silverhand.test' })
      .expect(200);

    expect(body.message).toMatch(/Se o e-mail estiver cadastrado/);
    expect(mailer.sent).toHaveLength(0);
  });

  test('uses a refresh token once, even in simultaneous requests', async () => {
    const user = await createUser();
    const login = await request(app)
      .post(`${API}/auth/login`)
      .send({ email: user.email, password: DEFAULT_PASSWORD })
      .expect(200);

    const responses = await Promise.all(
      Array.from({ length: 3 }, () =>
        request(app).post(`${API}/auth/refresh`).set('Cookie', refreshCookie(login)),
      ),
    );

    expect(responses.map(({ status }) => status).sort()).toEqual([204, 401, 401]);
    expect(await prisma.session.count({ where: { revokedAt: null } })).toBe(0);
  });

  test('uses a reset link once, even in simultaneous requests', async () => {
    const user = await createUser();
    await request(app)
      .post(`${API}/auth/request-password-reset`)
      .send({ email: user.email })
      .expect(200);
    const token = mailer.lastResetToken();

    const responses = await Promise.all(
      ['nova-senha-1', 'nova-senha-2'].map((newPassword) =>
        request(app).post(`${API}/auth/reset-password`).send({ token, newPassword }),
      ),
    );

    expect(responses.map(({ status }) => status).sort()).toEqual([200, 400]);
  });

  test('answers the same when the reset e-mail cannot be sent', async () => {
    const user = await createUser();
    mailer.isDown = true;

    await request(app)
      .post(`${API}/auth/request-password-reset`)
      .send({ email: user.email })
      .expect(200);
  });

  test('refuses duplicated accounts registered at the same time', async () => {
    const responses = await Promise.all(
      Array.from({ length: 3 }, () => request(app).post(`${API}/auth/register`).send(registration)),
    );
    expect(responses.map(({ status }) => status).sort()).toEqual([201, 409, 409]);
  });

  test('refuses passwords longer than bcrypt can tell apart', async () => {
    await request(app)
      .post(`${API}/auth/register`)
      .send({ ...registration, password: 'ã'.repeat(37) })
      .expect(422);
  });
});
