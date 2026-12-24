import type { CatalogCategory } from '@/features/catalog';

/** Search engine description of the whole catalog. */
export const CATALOG_DESCRIPTION =
  'Guitarras, contrabaixos e violões num só catálogo. Filtre por categoria, cordas, marca e preço, com desconto no Pix e parcelamento sem juros.';

/** Search engine description of each category. */
export const CATEGORY_DESCRIPTIONS: Record<CatalogCategory, string> = {
  guitarra:
    'Guitarras Fender, PRS, Gretsch, Yamaha, Tagima e outras. Compare preços e avaliações, com desconto no Pix e parcelamento sem juros.',
  contrabaixo:
    'Contrabaixos de 4 e 5 cordas Fender, Squier, Spector e Yamaha. Compare preços e avaliações, com desconto no Pix e parcelamento sem juros.',
  violao:
    'Violões de nylon e aço, acústicos e eletroacústicos, Martin, Sigma, Godin, Tagima e outros, com desconto no Pix e parcelamento sem juros.',
};
