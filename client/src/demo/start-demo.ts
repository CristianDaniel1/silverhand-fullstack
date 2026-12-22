import { setupWorker } from 'msw/browser';
import { demoHandlers } from './handlers';

/**
 * Starts the mock API before the store renders. Requests the demo does not know (such as
 * ViaCEP and the images) go to the network as usual.
 */
export const startDemo = async () => {
  const worker = setupWorker(...demoHandlers);
  await worker.start({
    onUnhandledFrame: 'bypass',
    quiet: true,
    serviceWorker: { url: `${import.meta.env.BASE_URL}mockServiceWorker.js` },
  });
};
