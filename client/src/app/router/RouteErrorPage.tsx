import { isRouteErrorResponse, ScrollRestoration, useRouteError } from 'react-router';
import johnnyPlayingImage from '@/assets/Johnny-Silverhand-playing-guitar.webp';
import { JohnnyQuote } from '@/shared/components/johnny/JohnnyQuote';
import { ButtonLink } from '@/shared/components/ui/ButtonLink';
import { ROUTES } from '@/shared/constants/routes.constants';
import { useJohnnyLine } from '@/shared/hooks/useJohnnyLine';
import { isApiError } from '@/shared/lib/api-error';
import { Footer } from '../layouts/components/Footer';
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
  const notFoundLine = useJohnnyLine('notFound');
  const serverErrorLine = useJohnnyLine('serverError');

  const title = isNotFound ? 'Página não encontrada' : 'Algo deu errado';
  const description =
    message ||
    (isNotFound ? 'O endereço não existe ou mudou de lugar.' : 'Tente de novo em instantes.');

  return (
    <div className="flex min-h-dvh flex-col bg-paper">
      <title>{`${title} · SilverHand`}</title>
      <Header />
      <main className="relative isolate flex flex-1 items-end overflow-hidden bg-ink">
        <img
          src={johnnyPlayingImage}
          alt=""
          className="absolute inset-0 -z-10 size-full object-cover opacity-60"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-linear-to-t from-ink via-ink/60 to-transparent"
        />
        <div className="mx-auto flex w-full max-w-7xl flex-col gap-6 px-4 py-16 sm:px-6 lg:px-8">
          {status !== undefined && (
            <p className="font-display text-6xl font-bold text-ember">{status}</p>
          )}
          <h1 className="font-display text-display text-bone">{title}</h1>
          <p className="max-w-prose text-lg text-chrome">{description}</p>
          <JohnnyQuote line={isNotFound ? notFoundLine : serverErrorLine} size="lg" />
          <div className="flex flex-wrap gap-3">
            <ButtonLink to={ROUTES.home} surface="dark">
              Página inicial
            </ButtonLink>
            <ButtonLink to={ROUTES.catalog} variant="secondary" surface="dark">
              Ver instrumentos
            </ButtonLink>
          </div>
        </div>
      </main>
      <Footer />
      <ScrollRestoration />
    </div>
  );
};
