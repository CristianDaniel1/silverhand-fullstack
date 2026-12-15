import { http as mswHttp, HttpResponse } from 'msw';
import { describe, expect, test } from 'vitest';
import { API_URL, server } from '../testing/msw/server';
import { ApiError } from './api-error';
import { http } from './http';

describe('http client', () => {
  test("turns API failures into ApiError with the API's message and code", async () => {
    server.use(
      mswHttp.get(`${API_URL}/cart`, () =>
        HttpResponse.json({ error: 'Item esgotado', code: 'OUT_OF_STOCK' }, { status: 422 }),
      ),
    );

    const request = http.get('cart');

    await expect(request).rejects.toBeInstanceOf(ApiError);
    await expect(request).rejects.toMatchObject({
      message: 'Item esgotado',
      status: 422,
      code: 'OUT_OF_STOCK',
    });
  });

  test('renews the session once on a 401 and replays the request', async () => {
    let cartRequests = 0;
    server.use(
      mswHttp.get(`${API_URL}/cart`, () => {
        cartRequests += 1;
        if (cartRequests === 1) return HttpResponse.json({ error: 'Expirou' }, { status: 401 });
        return HttpResponse.json({ id: 1 });
      }),
      mswHttp.post(`${API_URL}/auth/refresh`, () => new HttpResponse(null, { status: 204 })),
    );

    const response = await http.get('cart');

    expect(response.data).toEqual({ id: 1 });
    expect(cartRequests).toBe(2);
  });

  test('gives up with the original 401 when the session cannot be renewed', async () => {
    server.use(
      mswHttp.get(`${API_URL}/cart`, () =>
        HttpResponse.json({ error: 'Faça login', code: 'NOT_AUTHENTICATED' }, { status: 401 }),
      ),
      mswHttp.post(`${API_URL}/auth/refresh`, () =>
        HttpResponse.json({ error: 'Sessão expirada' }, { status: 401 }),
      ),
    );

    await expect(http.get('cart')).rejects.toMatchObject({
      status: 401,
      code: 'NOT_AUTHENTICATED',
      isUnauthorized: true,
    });
  });
});
