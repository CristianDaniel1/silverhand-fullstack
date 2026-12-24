import { CartIcon } from '@/shared/components/icons/CartIcon';
import type { ButtonSize, ButtonVariant } from '@/shared/components/ui/interfaces/button.interface';
import { Button } from '@/shared/components/ui/Button';
import type { Instrument } from '@/shared/interfaces/instrument.interface';
import { cn } from '@/shared/lib/cn';
import { useAddToCart } from '../hooks/mutations/useAddToCart';

interface AddToCartButtonProps {
  instrument: Pick<Instrument, 'id' | 'name' | 'stock'>;
  quantity?: number;
  size?: ButtonSize;
  variant?: ButtonVariant;
  className?: string;
}

/** "Adicionar ao carrinho", disabled when the instrument is sold out. */
export const AddToCartButton = ({
  instrument,
  quantity,
  size = 'md',
  variant = 'outline',
  className,
}: AddToCartButtonProps) => {
  const { mutate, isPending } = useAddToCart();
  const isSoldOut = instrument.stock <= 0;

  return (
    <Button
      size={size}
      variant={variant}
      isLoading={isPending}
      disabled={isSoldOut}
      onClick={() => mutate({ instrumentId: instrument.id, quantity })}
      aria-label={isSoldOut ? undefined : `Adicionar ${instrument.name} ao carrinho`}
      className={cn('w-full', className)}
    >
      {!isPending && !isSoldOut && <CartIcon className="size-5" />}
      {isSoldOut ? 'Esgotado' : 'Adicionar'}
    </Button>
  );
};
