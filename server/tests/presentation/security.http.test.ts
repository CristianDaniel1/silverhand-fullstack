import { describe, test, expect } from 'vitest';
import express from 'express';
import request from 'supertest';
import { validateData } from '../../src/presentation/middlewares/validation-data.middleware.ts';
import { AuthRolesMiddleware } from '../../src/presentation/middlewares/auth-roles.middleware.ts';
import { UpdateUserSchema } from '../../src/presentation/users/schemas/update-user.validator.ts';
import { Role } from '../../src/domain/entities/user.entity.ts';
import { testServer } from '../test-server.ts';

const API = '/silverhand/api';
const USER_ID = '11111111-1111-4111-8111-111111111111';

describe('validateData middleware', () => {
  const app = express();
  app.use(express.json());
  app.put('/users/:id', validateData(UpdateUserSchema), (req, res) => {
    res.json({ body: req.body, params: req.params });
  });

  test('strips fields that are not part of the schema, such as role', async () => {
    const { body } = await request(app)
      .put(`/users/${USER_ID}`)
      .send({ name: 'Johnny', role: 'ADMIN_ROLE', createdAt: '2077-01-01' })
      .expect(200);

    expect(body.body).toEqual({ name: 'Johnny' });
    expect(body.params).toEqual({ id: USER_ID });
  });

  test('rejects a profile picture that is not an image data URI', async () => {
    await request(app)
      .put(`/users/${USER_ID}`)
      .send({ profilePic: 'https://example.com/anything' })
      .expect(422);
  });

  test('accepts a base64 image as profile picture', async () => {
    await request(app)
      .put(`/users/${USER_ID}`)
      .send({ profilePic: 'data:image/png;base64,iVBORw0KGgo=' })
      .expect(200);
  });
});

describe('authorizeRoles middleware', () => {
  const app = express();
  app.get('/admin', AuthRolesMiddleware.authorizeRoles(Role.ADMIN), (_req, res) => {
    res.sendStatus(204);
  });

  test('responds 401 when there is no authenticated user', async () => {
    await request(app).get('/admin').expect(401);
  });
});

describe('Server hardening', () => {
  const app = testServer.app;

  test('sets security headers', async () => {
    const response = await request(app).get(`${API}/rota-inexistente`);

    expect(response.headers['x-content-type-options']).toBe('nosniff');
    expect(response.headers['x-powered-by']).toBeUndefined();
  });

  test('responds with JSON 404 for unknown routes', async () => {
    const { body } = await request(app).get(`${API}/rota-inexistente`).expect(404);

    expect(body).toEqual({ error: 'Rota não encontrada' });
  });

  test('rejects requests from origins that are not allowed with 403', async () => {
    await request(app)
      .get(`${API}/rota-inexistente`)
      .set('Origin', 'https://evil.example')
      .expect(403);
  });

  test('rejects JSON bodies above the default limit with 413', async () => {
    const hugeName = 'a'.repeat(150 * 1024);

    await request(app)
      .post(`${API}/auth/login`)
      .send({ email: 'johnny@silverhand.test', password: hugeName })
      .expect(413);
  });

  test('rejects malformed JSON with 400', async () => {
    await request(app)
      .post(`${API}/auth/login`)
      .set('Content-Type', 'application/json')
      .send('{"email": ')
      .expect(400);
  });

  test('logout works without a token and clears the cookie', async () => {
    const response = await request(app).post(`${API}/auth/logout`).expect(200);

    expect(response.headers['set-cookie']?.[0]).toMatch(/^access_token=;/);
  });

  test('user endpoints require authentication', async () => {
    await request(app).get(`${API}/users/${USER_ID}`).expect(401);
  });
});
