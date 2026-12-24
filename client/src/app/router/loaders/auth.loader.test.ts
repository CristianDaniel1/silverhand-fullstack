import { http, HttpResponse } from 'msw';
import { describe, expect, test } from 'vitest';
import { authKeys } from '@/features/auth';
import { queryClient } from '@/shared/lib/query-client';
import { buildUser } from '@/shared/testing/fixtures';
import { API_URL, server } from '@/shared/testing/msw/server';
import { createAuthLoader, guestLoader } from './auth.loader';

const answerSessionWith = (response: () => Response) => {
  server.use(http.get(`${API_URL}/auth/check`, response));
};

const visitorSession = () => HttpResponse.json({ error: 'Faça login' }, { status: 401 });

const loaderArgs = (path: string) => ({ request: new Request(`http://localhost${path}`) });

const redirectTarget = (result: unknown) =>
  result instanceof Response ? result.headers.get('Location') : null;

describe('route loaders', () => {
  test('send visitors of protected pages to the login, returning there afterwards', async () => {
    answerSessionWith(visitorSession);
    expect(redirectTarget(await createAuthLoader()(loaderArgs('/checkout?passo=pagamento')))).toBe(
      '/login?voltar=%2Fcheckout%3Fpasso%3Dpagamento',
    );
  });

  test('send users without the required role to the home page', async () => {
    answerSessionWith(() => HttpResponse.json(buildUser({ role: 'USER_ROLE' })));
    expect(redirectTarget(await createAuthLoader(['ADMIN_ROLE'])(loaderArgs('/admin')))).toBe('/');
  });

  test('let allowed users in', async () => {
    answerSessionWith(() => HttpResponse.json(buildUser({ role: 'ADMIN_ROLE' })));
    expect(await createAuthLoader(['ADMIN_ROLE'])(loaderArgs('/admin'))).toMatchObject({
      role: 'ADMIN_ROLE',
    });
  });

  test('reuse a fresh session instead of asking the API on every navigation', async () => {
    let sessionRequests = 0;
    answerSessionWith(() => {
      sessionRequests += 1;
      return HttpResponse.json(buildUser());
    });

    await createAuthLoader()(loaderArgs('/checkout'));
    await createAuthLoader()(loaderArgs('/checkout?passo=pagamento'));

    expect(sessionRequests).toBe(1);
  });

  test('remember a visitor until someone signs in', async () => {
    let sessionRequests = 0;
    answerSessionWith(() => {
      sessionRequests += 1;
      return visitorSession();
    });

    await guestLoader();
    expect(await guestLoader()).toBeNull();
    expect(sessionRequests).toBe(1);

    queryClient.setQueryData(authKeys.session(), buildUser());
    expect(redirectTarget(await guestLoader())).toBe('/perfil');
  });

  test('keep signed-in users out of the login and sign-up pages', async () => {
    answerSessionWith(() => HttpResponse.json(buildUser()));
    expect(redirectTarget(await guestLoader())).toBe('/perfil');
  });

  test('let visitors open the login', async () => {
    answerSessionWith(visitorSession);
    expect(await guestLoader()).toBeNull();
  });
});
