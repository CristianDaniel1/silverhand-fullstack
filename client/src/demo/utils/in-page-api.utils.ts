import { getResponse } from 'msw';
import { http } from '@/shared/lib/http';
import { demoHandlers } from '../handlers';

/**
 * Answers the API calls inside the page, without a service worker. For visitors that have none,
 * such as some crawlers and private windows, which would otherwise get a blank page.
 */
export const answerInsidePage = () => {
  http.defaults.adapter = 'fetch';
  http.defaults.env = {
    ...http.defaults.env,
    fetch: async (input: RequestInfo | URL, init?: RequestInit) => {
      const request = new Request(input, init);
      return (await getResponse(demoHandlers, request.clone())) ?? fetch(request);
    },
  };
};
