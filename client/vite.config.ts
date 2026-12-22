import babel from '@rolldown/plugin-babel';
import tailwindcss from '@tailwindcss/vite';
import react, { reactCompilerPreset } from '@vitejs/plugin-react';
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import { defineConfig, type Plugin } from 'vite';

const MSW_WORKER_FILE = 'mockServiceWorker.js';

/**
 * Ships MSW's service worker in demo builds only, read from the installed msw package: it never
 * goes stale after an msw update and the regular build does not carry it.
 */
const mswWorker = (): Plugin => {
  const readWorker = () =>
    readFileSync(createRequire(import.meta.url).resolve(`msw/${MSW_WORKER_FILE}`), 'utf8');

  return {
    name: 'silverhand:msw-worker',
    configureServer(server) {
      server.middlewares.use(`/${MSW_WORKER_FILE}`, (_request, response) => {
        response.setHeader('Content-Type', 'text/javascript');
        response.end(readWorker());
      });
    },
    generateBundle() {
      this.emitFile({ type: 'asset', fileName: MSW_WORKER_FILE, source: readWorker() });
    },
  };
};

/**
 * main.tsx awaits the mock API before rendering, so the browser would only ask for that chunk
 * after running the entry. Preloading it from the HTML downloads both at once.
 */
const preloadDemoChunk = (): Plugin => {
  let base = '/';

  return {
    name: 'silverhand:preload-demo-chunk',
    apply: 'build',
    configResolved(config) {
      base = config.base;
    },
    transformIndexHtml: {
      order: 'post',
      handler: (_html, { bundle }) =>
        Object.values(bundle ?? {})
          .filter((output) => output.type === 'chunk' && output.name === 'start-demo')
          .map((chunk) => ({
            tag: 'link',
            attrs: { rel: 'modulepreload', crossorigin: true, href: `${base}${chunk.fileName}` },
            injectTo: 'head',
          })),
    },
  };
};

export default defineConfig(({ mode }) => ({
  resolve: { alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) } },
  plugins: [
    react(),
    // React Compiler (stable Babel build): memoizes components and hooks automatically.
    babel({ presets: [reactCompilerPreset()] }),
    tailwindcss(),
    mode === 'demo' && [mswWorker(), preloadDemoChunk()],
  ],
}));
