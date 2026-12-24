import { setupWorker } from 'msw/browser';
import { BASE_PATH } from '@/shared/config/env';
import { demoHandlers } from './handlers';
import { answerInsidePage } from './utils/in-page-api.utils';

/**
 * Starts the mock API before the store renders. Requests the demo does not know (such as
 * ViaCEP and the images) go to the network as usual. Without a service worker, the page itself
 * answers the API calls.
 */
export const startDemo = async () => {
  const worker = setupWorker(...demoHandlers);
  try {
    await worker.start({
      onUnhandledFrame: 'bypass',
      quiet: true,
      serviceWorker: { url: `${BASE_PATH}mockServiceWorker.js` },
    });
  } catch {
    answerInsidePage();
  }
};
