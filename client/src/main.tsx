import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import { App } from './app/App';
import { IS_DEMO } from './shared/config/env';

const rootElement = document.getElementById('root');
if (!rootElement) throw new Error('Missing #root element in index.html');

const render = () =>
  createRoot(rootElement).render(
    <StrictMode>
      <App />
    </StrictMode>,
  );

if (IS_DEMO) {
  const { startDemo } = await import('./demo/start-demo');
  await startDemo();
}
render();
