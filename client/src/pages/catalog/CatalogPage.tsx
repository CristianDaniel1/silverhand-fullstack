import { useSearchParams } from 'react-router';
import { AddToCartButton } from '@/features/cart';
import { CATEGORY_TITLES, CatalogView, readCatalogFilters } from '@/features/catalog';

/** Catalog page; the filters, search and sort live in the URL. */
export const CatalogPage = () => {
  const [searchParams] = useSearchParams();
  const { category } = readCatalogFilters(searchParams);
  const pageTitle = category ? CATEGORY_TITLES[category] : 'Instrumentos de corda';

  return (
    <main className="bg-paper">
      <title>{`${pageTitle} · SilverHand`}</title>
      <meta
        name="description"
        content="Filtre por categoria, cordas, marca e preço. Preço real, desconto no Pix e parcelamento sem juros."
      />
      <CatalogView renderAction={(instrument) => <AddToCartButton instrument={instrument} />} />
    </main>
  );
};
