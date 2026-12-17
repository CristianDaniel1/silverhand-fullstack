import { Link } from 'react-router';
import { AddToCartButton } from '@/features/cart';
import { catalogPath, FeaturedInstruments } from '@/features/catalog';
import shareImage from '@/assets/guitar-img-1.webp';
import { JohnnyQuote } from '@/shared/components/johnny/JohnnyQuote';
import { PublicPageMeta } from '@/shared/components/seo/PublicPageMeta';
import { ButtonLink } from '@/shared/components/ui/ButtonLink';
import { FEATURED_SECTION_ID, ROUTES } from '@/shared/constants/routes.constants';
import { useJohnnyLine } from '@/shared/hooks/useJohnnyLine';
import { CATEGORY_TILES } from './data/category-tiles.data';
import { STYLE_TILES } from './data/style-tiles.data';
import { HeroSlider } from './HeroSlider';
import { TILE_LABEL_CLASSES } from './styles/home-page.styles';

/** Home page: hero, categories, Johnny's picks, the tone finder and the "SilverHand Style" mood board. */
export const HomePage = () => {
  const picksLine = useJohnnyLine('featuredPicks');

  return (
    <main>
      <PublicPageMeta
        title="Instrumentos de corda com alma de rock"
        description="Guitarras, contrabaixos e violões com preço real, desconto no Pix e parcelamento sem juros. Uma loja de fã com a voz do Johnny Silverhand."
        path={ROUTES.home}
        image={shareImage}
      />
      <HeroSlider />

      <section aria-label="Categorias" className="bg-ink">
        <ul className="mx-auto grid max-w-7xl gap-px bg-stage-raised sm:grid-cols-3">
          {CATEGORY_TILES.map((tile) => (
            <li key={tile.category} className="bg-ink">
              <Link
                to={catalogPath({ category: tile.category })}
                className="group flex h-full flex-col gap-1 px-6 py-8 transition-colors hover:bg-stage focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ember"
              >
                <span className="font-display text-3xl font-bold text-bone transition-colors group-hover:text-ember">
                  {tile.title} <span aria-hidden="true">→</span>
                </span>
                <span className="text-chrome">{tile.tagline}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section
        id={FEATURED_SECTION_ID}
        aria-labelledby="featured-title"
        className="mx-auto flex max-w-7xl scroll-mt-28 flex-col gap-8 px-4 py-16 sm:px-6 lg:px-8"
      >
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="flex flex-col gap-4">
            <h2 id="featured-title" className="font-display text-display text-ink">
              Escolhas do Johnny
            </h2>
            <JohnnyQuote line={picksLine} />
          </div>
          <ButtonLink to={ROUTES.catalog} variant="secondary">
            Ver catálogo completo
          </ButtonLink>
        </div>
        <FeaturedInstruments
          renderAction={(instrument) => <AddToCartButton instrument={instrument} />}
        />
      </section>

      <section aria-labelledby="tone-finder-title" className="bg-ink">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-6 px-4 py-12 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-2">
            <h2 id="tone-finder-title" className="font-display text-display text-bone">
              Não sabe por onde começar?
            </h2>
            <p className="max-w-prose text-chrome">
              Quatro perguntas sobre o seu som e a gente separa os instrumentos certos.
            </p>
          </div>
          <ButtonLink to={ROUTES.toneFinder} surface="dark" size="lg">
            Qual é o seu som?
          </ButtonLink>
        </div>
      </section>

      <section
        aria-labelledby="style-title"
        className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8"
      >
        <h2 id="style-title" className="mb-6 font-display text-display text-ink">
          Silver<span className="text-ember-deep">Hand</span> Style
        </h2>
        <ul className="grid grid-cols-3 gap-2 md:gap-4">
          {STYLE_TILES.map((tile) => (
            <li key={tile.word} className="relative aspect-square overflow-hidden bg-ink">
              <Link
                to={ROUTES.catalog}
                className="group block size-full focus-visible:outline-3 focus-visible:-outline-offset-3 focus-visible:outline-ember"
              >
                <img
                  src={tile.image}
                  alt={tile.alt}
                  loading="lazy"
                  width={tile.size}
                  height={tile.size}
                  className="size-full object-cover brightness-75 transition-transform duration-700 ease-snappy group-hover:scale-105"
                />
                <span aria-hidden="true" className={TILE_LABEL_CLASSES}>
                  <span className="text-3xl text-ember xs:text-5xl sm:text-7xl">S</span>
                  {tile.word}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
};
