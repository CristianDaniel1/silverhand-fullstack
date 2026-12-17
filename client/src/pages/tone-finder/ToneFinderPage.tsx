import { ToneFinder } from '@/features/catalog';
import { PublicPageMeta } from '@/shared/components/seo/PublicPageMeta';
import { ROUTES } from '@/shared/constants/routes.constants';

/** "Qual é o seu som?": a short quiz that ends in a filtered catalog. */
export const ToneFinderPage = () => (
  <main className="mx-auto flex max-w-3xl flex-col gap-8 px-4 py-12 sm:px-6 lg:py-16">
    <PublicPageMeta
      title="Qual é o seu som?"
      description="Quatro perguntas rápidas para achar a guitarra, o contrabaixo ou o violão que combina com você."
      path={ROUTES.toneFinder}
    />
    <header className="flex flex-col gap-3">
      <h1 className="font-display text-display text-ink">Qual é o seu som?</h1>
      <p className="max-w-prose text-smoke">
        Quatro perguntas e a gente monta uma vitrine para você. Dá para mudar tudo depois nos
        filtros do catálogo.
      </p>
    </header>
    <ToneFinder />
  </main>
);
