import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import { App } from './app/App';
import { IS_DEMO } from './shared/constants/demo.constants';

const rootElement = document.getElementById('root');
if (!rootElement) throw new Error('Missing #root element in index.html');

const render = () =>
  createRoot(rootElement).render(
    <StrictMode>
      <App />
    </StrictMode>,
  );

// The demo's mock API loads only in demo builds; elsewhere this branch is removed.
if (IS_DEMO) {
  const { startDemo } = await import('./demo/start-demo');
  await startDemo();
}
render();
