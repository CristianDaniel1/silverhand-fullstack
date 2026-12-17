import request from 'supertest';
import { describe, expect, test } from 'vitest';
import { signIn } from './factories.ts';
import { API, app } from './test-app.ts';

describe('HTTP server', () => {
  test('reports health with the database status', async () => {
    const { body } = await request(app).get('/health').expect(200);
    expect(body).toEqual({ status: 'ok', database: 'up' });
  });

  test('sets security headers', async () => {
    const response = await request(app).get('/health');
    expect(response.headers['x-content-type-options']).toBe('nosniff');
    expect(response.headers['x-powered-by']).toBeUndefined();
  });

  test('answers unknown routes with a JSON 404', async () => {
    const { body } = await request(app).get(`${API}/nada`).expect(404);
    expect(body).toEqual({ error: 'Rota não encontrada', code: 'ROUTE_NOT_FOUND' });
  });

  test('rejects origins that are not allowed', async () => {
    await request(app).get('/health').set('Origin', 'https://evil.example').expect(403);
  });

  test('refuses a signed-in mutation sent from another site (CSRF)', async () => {
    const { session } = await signIn();

    const response = await session
      .post(`${API}/cart/items`)
      .set('Origin', 'https://evil.example')
      .send({ instrumentId: 1, quantity: 1 })
      .expect(403);

    expect(response.body.code).toBe('FORBIDDEN');
  });

  test('rejects oversized and malformed JSON', async () => {
    await request(app)
      .post(`${API}/auth/login`)
      .send({ email: 'a@b.com', password: 'x'.repeat(150 * 1024) })
      .expect(413);

    const { body } = await request(app)
      .post(`${API}/auth/login`)
      .set('Content-Type', 'application/json')
      .send('{"email": ')
      .expect(400);
    expect(body.code).toBe('INVALID_JSON');
  });

  test('returns field details on validation errors', async () => {
    const { body } = await request(app)
      .post(`${API}/auth/login`)
      .send({ email: 'nope' })
      .expect(422);
    expect(body.code).toBe('VALIDATION_ERROR');
    expect(body.details).toEqual(
      expect.arrayContaining([
        { field: 'email', message: 'Invalid email address' },
        { field: 'password', message: 'Password is required' },
      ]),
    );
  });

  test('documents every route in OpenAPI', async () => {
    const { body } = await request(app).get('/docs/openapi.json').expect(200);
    const operations = Object.values(body.paths as Record<string, object>).flatMap(Object.keys);

    expect(body.openapi).toBe('3.1.0');
    expect(operations.length).toBeGreaterThanOrEqual(37);
    expect(body.paths['/api/v1/orders/{id}/cancel'].post.security).toEqual([{ cookieAuth: [] }]);
  });
});
