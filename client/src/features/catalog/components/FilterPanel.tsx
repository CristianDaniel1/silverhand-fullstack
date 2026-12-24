import { Button } from '@/shared/components/ui/Button';
import { Select } from '@/shared/components/ui/Select';
import { useCatalogFacets } from '../hooks/queries/useCatalogFacets';
import type { CatalogCategory, CatalogFilters } from '../interfaces/catalog-filters.interface';
import { CATEGORY_OPTIONS, STRING_NUM_OPTIONS } from '../data/catalog-filters.data';
import { FilterRadioGroup } from './FilterRadioGroup';
import { PriceRangeForm } from './PriceRangeForm';

interface FilterPanelProps {
  filters: CatalogFilters;
  onCategoryChange: (category?: CatalogCategory) => void;
  onStringNumChange: (stringNum?: number) => void;
  onBrandChange: (brand?: string) => void;
  onPriceRangeChange: (minPrice?: number, maxPrice?: number) => void;
  onClear: () => void;
  /** Distinguishes the ids of the desktop sidebar and the mobile sheet. */
  idPrefix: string;
}

/** Category, strings, brand and price filters. Every change goes straight to the URL. */
export const FilterPanel = ({
  filters,
  onCategoryChange,
  onStringNumChange,
  onBrandChange,
  onPriceRangeChange,
  onClear,
  idPrefix,
}: FilterPanelProps) => {
  const { data: facets } = useCatalogFacets();
  const brandOptions = (facets?.brands ?? []).map((brand) => ({ value: brand, label: brand }));
  const priceLimits = facets && { min: facets.minPrice, max: facets.maxPrice };

  return (
    <div className="flex flex-col gap-8">
      <FilterRadioGroup
        legend="Categoria"
        name={`${idPrefix}-category`}
        options={CATEGORY_OPTIONS}
        value={filters.category}
        onChange={onCategoryChange}
      />
      <FilterRadioGroup
        legend="Cordas"
        name={`${idPrefix}-strings`}
        options={STRING_NUM_OPTIONS}
        value={filters.stringNum}
        onChange={onStringNumChange}
      />
      <Select
        id={`${idPrefix}-brand`}
        label="Marca"
        placeholder="Todas as marcas"
        options={brandOptions}
        value={filters.brand ?? ''}
        onChange={(event) => onBrandChange(event.target.value || undefined)}
      />
      <PriceRangeForm
        idPrefix={idPrefix}
        minPrice={filters.minPrice}
        maxPrice={filters.maxPrice}
        limits={priceLimits}
        onApply={onPriceRangeChange}
      />
      <Button variant="ghost" size="sm" onClick={onClear} className="self-start">
        Limpar filtros
      </Button>
    </div>
  );
};
