import type { CatalogFacets } from '../../../domain/instruments/interfaces/catalog-facets.interface.ts';

export class CatalogFacetsResponseDto {
  private constructor(
    public readonly brands: string[],
    /** Lowest price in reais. */
    public readonly minPrice: number,
    /** Highest price in reais. */
    public readonly maxPrice: number,
  ) {}

  static fromFacets({ brands, minPrice, maxPrice }: CatalogFacets): CatalogFacetsResponseDto {
    return new CatalogFacetsResponseDto(brands, minPrice.toDecimal(), maxPrice.toDecimal());
  }
}
