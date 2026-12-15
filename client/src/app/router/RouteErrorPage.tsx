import { isRouteErrorResponse, Link, ScrollRestoration, useRouteError } from 'react-router';
import johnnyPlayingImage from '@/assets/Johnny-Silverhand-playing-guitar.webp';
import { Footer } from '@/shared/components/layout/Footer';
import { isApiError } from '@/shared/lib/api-error';
import { Header } from '../layouts/components/Header';
import type { PageErrorInfo } from './interfaces/page-error-info.interface';

/** Status and message of whatever a route threw (an unknown URL, an API error, a bug). */
const readRouteError = (error: unknown): PageErrorInfo => {
  if (isRouteErrorResponse(error)) return { status: error.status, message: '' };
  if (isApiError(error)) return { status: error.status, message: error.message };
  return { message: '' };
};

/** Error boundary of the routes: unknown URLs, failed loaders and unexpected errors. */
export const RouteErrorPage = () => {
  const { status, message } = readRouteError(useRouteError());
  const isNotFound = status === 404;

  return (
    <>
      <ScrollRestoration />
      <Header />
      <main className="min-h-screen overflow-clip bg-slate-50">
        <div className="max-container h-full min-h-screen bg-white padding-x padding-y">
          <h2 className="py-14 text-center text-3xl sm:text-4xl">
            <div className="pb-4 font-merry">
              Ops, ocorreu um erro <span className="font-semibold text-primary">{status}</span>
            </div>
            <div className="text-xl sm:text-2xl">
              {message || (isNotFound ? 'Acho que o caminho tá errado' : '')}
            </div>
          </h2>
          <div className="relative max-container-2 mx-auto overflow-clip rounded-md">
            <img
              src={johnnyPlayingImage}
              alt="Johnny Silverhand tocando guitarra"
              className="h-full w-full object-cover"
            />
            <div className="bottom-0 flex w-full flex-col items-center justify-center gap-3 bg-black px-3 pb-6 text-center text-balance text-tertiary sm:absolute sm:top-8 sm:bottom-auto sm:flex-row sm:gap-6 sm:bg-transparent sm:px-6 sm:text-xl">
              <p>
                {isNotFound ? 'Ou você escreveu errado ou isso nem existe,' : 'Que droga,'} tenta
                acessar essa página:
              </p>
              <Link
                to="/"
                className="rounded-sm border-2 border-primary px-3 py-2 font-medium text-primary duration-200 hover:border-white hover:text-white"
              >
                Página principal
              </Link>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
};
