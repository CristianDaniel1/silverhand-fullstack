/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** Base URL of the API, such as http://localhost:3000/api/v1. */
  readonly VITE_API_URL?: string;
  /** Public address of the store, such as https://silverhand.example (canonical links, sitemap). */
  readonly VITE_SITE_URL?: string;
  /** "demo" runs the store alone in the browser, with a mock API (no server). */
  readonly VITE_APP_MODE?: 'demo';
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
