import type { FormEvent } from 'react';
import { Button } from '@/shared/components/ui/Button';
import { Input } from '@/shared/components/ui/Input';
import type { PriceLimits } from '../interfaces/price-limits.interface';

interface PriceRangeFormProps {
  /** Distinguishes the ids of the desktop sidebar and the mobile sheet. */
  idPrefix: string;
  minPrice?: number;
  maxPrice?: number;
  /** Cheapest and most expensive prices of the catalog, as placeholders. */
  limits?: PriceLimits;
  onApply: (minPrice?: number, maxPrice?: number) => void;
}

const readPrice = (formData: FormData, field: string): number | undefined => {
  const price = Math.floor(Number(formData.get(field)));
  return price > 0 ? price : undefined;
};

/**
 * Minimum and maximum price, applied together. The form remounts when the applied range changes
 * (such as a removed chip), so the fields follow the URL.
 */
export const PriceRangeForm = ({
  idPrefix,
  minPrice,
  maxPrice,
  limits,
  onApply,
}: PriceRangeFormProps) => {
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    onApply(readPrice(formData, 'minPrice'), readPrice(formData, 'maxPrice'));
  };

  return (
    <form
      onSubmit={handleSubmit}
      aria-label="Faixa de preço"
      key={`${minPrice}-${maxPrice}`}
      className="flex flex-col gap-3"
    >
      <p className="text-sm font-semibold tracking-wider text-ink uppercase">Preço (R$)</p>
      <div className="grid grid-cols-2 gap-3">
        <Input
          id={`${idPrefix}-min-price`}
          name="minPrice"
          label="Mínimo"
          type="number"
          inputMode="numeric"
          min={0}
          defaultValue={minPrice}
          placeholder={limits ? String(Math.floor(limits.min)) : undefined}
        />
        <Input
          id={`${idPrefix}-max-price`}
          name="maxPrice"
          label="Máximo"
          type="number"
          inputMode="numeric"
          min={0}
          defaultValue={maxPrice}
          placeholder={limits ? String(Math.ceil(limits.max)) : undefined}
        />
      </div>
      <Button type="submit" variant="secondary" size="sm">
        Aplicar preço
      </Button>
    </form>
  );
};
