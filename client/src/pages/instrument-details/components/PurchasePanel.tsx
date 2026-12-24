import { useState } from 'react';
import { AddToCartButton } from '@/features/cart';
import { QuantityStepper } from '@/shared/components/ui/QuantityStepper';
import { MAX_QUANTITY_PER_ITEM } from '@/shared/constants/store-policy.constants';
import type { Instrument } from '@/shared/interfaces/instrument.interface';

interface PurchasePanelProps {
  instrument: Pick<Instrument, 'id' | 'name' | 'stock'>;
}

/** Quantity and "add to cart". Remount it (with a key) when the instrument changes. */
export const PurchasePanel = ({ instrument }: PurchasePanelProps) => {
  const [quantity, setQuantity] = useState(1);
  const maxQuantity = Math.min(instrument.stock, MAX_QUANTITY_PER_ITEM);

  return (
    <>
      {instrument.stock > 0 && (
        <div className="flex flex-wrap items-center gap-4">
          <QuantityStepper
            quantity={quantity}
            itemName={instrument.name}
            max={maxQuantity}
            onDecrease={() => setQuantity((current) => Math.max(1, current - 1))}
            onIncrease={() => setQuantity((current) => Math.min(maxQuantity, current + 1))}
          />
          <p className="text-sm text-smoke">
            {instrument.stock === 1 ? '1 disponível' : `${instrument.stock} disponíveis`}
          </p>
        </div>
      )}
      <AddToCartButton instrument={instrument} quantity={quantity} size="lg" variant="primary" />
    </>
  );
};
