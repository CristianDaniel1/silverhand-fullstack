import { Link, useParams } from 'react-router';
import { useAuth } from '@/features/auth';
import { AddToCartButton } from '@/features/cart';
import {
  CATALOG_CATEGORY_BY_CODE,
  CATEGORY_TITLES,
  catalogPath,
  InstrumentGallery,
  InstrumentPrice,
  RelatedInstruments,
  SpecsTable,
  StockBadge,
  useInstrument,
} from '@/features/catalog';
import { InstrumentReviews, REVIEWS_SECTION_ID, reviewCountLabel } from '@/features/reviews';
import { JohnnyQuote } from '@/shared/components/johnny/JohnnyQuote';
import { RatingStars } from '@/shared/components/ui/RatingStars';
import { PublicPageMeta } from '@/shared/components/seo/PublicPageMeta';
import { ROUTES, instrumentRoute } from '@/shared/constants/routes.constants';
import { isApiError } from '@/shared/lib/api-error';
import { useJohnnyLine } from '@/shared/hooks/useJohnnyLine';
import { InstrumentFacts } from './components/InstrumentFacts';
import { PurchaseConditions } from './components/PurchaseConditions';
import { PurchasePanel } from './components/PurchasePanel';
import { instrumentFacts } from './utils/instrument-facts.utils';
import { breadcrumbJsonLd } from './utils/breadcrumb-json-ld.utils';
import { productJsonLd } from './utils/product-json-ld.utils';

/**
 * Product page. The route loader has already cached the instrument, maybe from a list: if it
 * left the store since then, the refresh opens the "not found" page.
 */
export const InstrumentDetailsPage = () => {
  const { slug = '' } = useParams();
  const { data: instrument, error } = useInstrument(slug);
  const soldOutLine = useJohnnyLine('outOfStock');
  const { userAuth } = useAuth();

  if (isApiError(error) && error.isNotFound) throw error;
  if (!instrument) return null;

  const category = CATALOG_CATEGORY_BY_CODE[instrument.category];
  const isSoldOut = instrument.stock <= 0;
  const hasSpecs = Boolean(instrument.specs && Object.keys(instrument.specs).length);

  return (
    <main className="mx-auto flex max-w-7xl flex-col gap-16 px-4 py-8 sm:px-6 lg:px-8">
      <PublicPageMeta
        title={instrument.name}
        description={
          instrument.description ?? `${instrument.name}, ${instrument.brand}. Compre na SilverHand.`
        }
        path={instrumentRoute(instrument.slug)}
        image={instrument.image ?? undefined}
      />
      <script type="application/ld+json">{productJsonLd(instrument)}</script>
      <script type="application/ld+json">
        {breadcrumbJsonLd([
          { name: 'Início', path: ROUTES.home },
          { name: CATEGORY_TITLES[category], path: catalogPath({ category }) },
          { name: instrument.name, path: instrumentRoute(instrument.slug) },
        ])}
      </script>

      <div className="flex flex-col gap-6">
        <nav aria-label="Trilha de navegação">
          <ol className="flex flex-wrap items-center gap-2 text-sm text-smoke">
            <li>
              <Link to={ROUTES.home} className="hover:text-ink">
                Início
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li>
              <Link to={catalogPath({ category })} className="hover:text-ink">
                {CATEGORY_TITLES[category]}
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li aria-current="page" className="max-w-full truncate text-ink">
              {instrument.name}
            </li>
          </ol>
        </nav>

        <article className="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]">
          <InstrumentGallery
            key={instrument.id}
            name={instrument.name}
            images={instrument.images}
            coverImage={instrument.image}
          />
          <div className="flex flex-col gap-6">
            <div className="flex flex-col gap-2">
              <p className="text-sm font-semibold tracking-widest text-smoke uppercase">
                {instrument.brand} · {instrument.stringNum} cordas
              </p>
              <h1 className="text-2xl leading-snug text-balance text-ink sm:text-3xl">
                {instrument.name}
              </h1>
              <a
                href={`#${REVIEWS_SECTION_ID}`}
                className="flex w-fit items-center gap-2 text-smoke hover:text-ink"
              >
                <RatingStars
                  rating={instrument.rating.average}
                  label={instrument.rating.count ? undefined : 'Sem avaliações'}
                />
                <span className="underline-offset-4 hover:underline">
                  {reviewCountLabel(instrument.rating.count)}
                </span>
              </a>
              <StockBadge stock={instrument.stock} className="w-fit" />
            </div>
            <InstrumentPrice instrument={instrument} size="lg" />
            <PurchasePanel key={instrument.id} instrument={instrument} />
            {isSoldOut && <JohnnyQuote line={soldOutLine} />}
            <PurchaseConditions instrument={instrument} />
            <InstrumentFacts facts={instrumentFacts(instrument)} />
            {instrument.description && (
              <p className="leading-relaxed text-ink">{instrument.description}</p>
            )}
            {instrument.legend && (
              <section aria-labelledby="legend-title" className="flex flex-col gap-3">
                <h2 id="legend-title" className="font-display text-xl text-ink">
                  A lenda
                </h2>
                <JohnnyQuote line={instrument.legend} />
              </section>
            )}
          </div>
        </article>
      </div>

      {hasSpecs && instrument.specs && (
        <section aria-labelledby="specs-title" className="flex max-w-3xl flex-col gap-4">
          <h2 id="specs-title" className="font-display text-3xl text-ink">
            Especificações
          </h2>
          <SpecsTable specs={instrument.specs} />
        </section>
      )}

      <InstrumentReviews
        key={instrument.id}
        instrumentId={instrument.id}
        isSignedIn={Boolean(userAuth)}
      />

      <RelatedInstruments
        instrument={instrument}
        renderAction={(related) => <AddToCartButton instrument={related} />}
      />
    </main>
  );
};
