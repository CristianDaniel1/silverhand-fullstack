import { CartIcon } from '@/shared/components/icons/CartIcon';
import { Button } from '@/shared/components/legacy-ui/Button';
import { Spinner } from '@/shared/components/legacy-ui/Spinner';
import { useAddToCart } from '../hooks/mutations/useAddToCart';

interface AddToCartButtonProps {
  instrumentId: number;
}

/** Compact "add to cart" button of the catalog cards. */
export const AddToCartButton = ({ instrumentId }: AddToCartButtonProps) => {
  const { mutate, isPending } = useAddToCart();

  return (
    <Button
      className="flex w-full items-center justify-center gap-2 text-sm xs:text-base"
      onClick={() => mutate(instrumentId)}
      disabled={isPending}
    >
      <div className="inline-block">
        {isPending ? <Spinner className="size-4" /> : <CartIcon />}
      </div>
      Adicionar
    </Button>
  );
};
