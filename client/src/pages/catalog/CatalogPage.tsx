import { useSearchParams } from 'react-router';
import { AddToCartButton } from '@/features/cart';
import { CATEGORY_TITLES, CatalogView, catalogPath, readCatalogFilters } from '@/features/catalog';
import { PublicPageMeta } from '@/shared/components/seo/PublicPageMeta';

/** Catalog page; the filters, search and sort live in the URL. */
export const CatalogPage = () => {
  const [searchParams] = useSearchParams();
  const { category } = readCatalogFilters(searchParams);
  const pageTitle = category ? CATEGORY_TITLES[category] : 'Instrumentos de corda';

  return (
    <main className="bg-paper">
      <PublicPageMeta
        title={pageTitle}
        description="Filtre por categoria, cordas, marca e preço. Preço real, desconto no Pix e parcelamento sem juros."
        path={catalogPath({ category })}
      />
      <CatalogView renderAction={(instrument) => <AddToCartButton instrument={instrument} />} />
    </main>
  );
};
