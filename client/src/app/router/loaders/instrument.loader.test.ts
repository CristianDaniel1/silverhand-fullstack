import { http, HttpResponse } from 'msw';
import { describe, expect, test } from 'vitest';
import { catalogKeys } from '@/features/catalog';
import { queryClient } from '@/shared/lib/query-client';
import { buildInstrument } from '@/shared/testing/fixtures';
import { API_URL, server } from '@/shared/testing/msw/server';
import { instrumentLoader } from './instrument.loader';

const instrument = buildInstrument();

const loadPage = (slug: string) =>
  instrumentLoader({ params: { slug } } as unknown as Parameters<typeof instrumentLoader>[0]);

const countRequests = () => {
  const requestedSlugs: string[] = [];
  server.use(
    http.get(`${API_URL}/instruments/:slug`, ({ params }) => {
      requestedSlugs.push(String(params.slug));
      return params.slug === instrument.slug
        ? HttpResponse.json(instrument)
        : HttpResponse.json({ error: 'Não existe' }, { status: 404 });
    }),
  );
  return requestedSlugs;
};

describe('instrumentLoader', () => {
  test('opens an instrument already listed without waiting for the API', async () => {
    const requestedSlugs = countRequests();
    queryClient.setQueryData(catalogKeys.featured(), [instrument]);

    await loadPage(instrument.slug);

    expect(requestedSlugs).toEqual([]);
    expect(queryClient.getQueryData(catalogKeys.detail(instrument.slug))).toEqual(instrument);
  });

  test('leaves the instrument of an outdated list to be refreshed by the page', async () => {
    queryClient.setQueryData(catalogKeys.featured(), [instrument]);
    await queryClient.invalidateQueries({ queryKey: catalogKeys.all });

    await loadPage(instrument.slug);

    const detail = queryClient.getQueryState(catalogKeys.detail(instrument.slug));
    expect(detail?.dataUpdatedAt).toBe(0);
  });

  test('asks the API for an instrument no list brought', async () => {
    const requestedSlugs = countRequests();

    await loadPage(instrument.slug);

    expect(requestedSlugs).toEqual([instrument.slug]);
  });

  test('turns an unknown instrument into the not found page', async () => {
    countRequests();

    await expect(loadPage('nao-existe')).rejects.toMatchObject({ status: 404 });
  });
});
