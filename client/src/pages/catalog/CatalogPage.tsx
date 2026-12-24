import { useSearchParams } from 'react-router';
import { AddToCartButton } from '@/features/cart';
import { CATEGORY_TITLES, CatalogView, catalogPath, readCatalogFilters } from '@/features/catalog';
import { PublicPageMeta } from '@/shared/components/seo/PublicPageMeta';
import { CATALOG_DESCRIPTION, CATEGORY_DESCRIPTIONS } from './data/catalog-descriptions.data';

/** Catalog page; the filters, search and sort live in the URL. */
export const CatalogPage = () => {
  const [searchParams] = useSearchParams();
  const { category } = readCatalogFilters(searchParams);
  const pageTitle = category ? CATEGORY_TITLES[category] : 'Instrumentos de corda';

  return (
    <main className="bg-paper">
      <PublicPageMeta
        title={pageTitle}
        description={category ? CATEGORY_DESCRIPTIONS[category] : CATALOG_DESCRIPTION}
        path={catalogPath({ category })}
      />
      <CatalogView renderAction={(instrument) => <AddToCartButton instrument={instrument} />} />
    </main>
  );
};
