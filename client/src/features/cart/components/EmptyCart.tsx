import emptyCartImage from '@/assets/empty-cart.webp';
import { EmptyState } from '@/shared/components/ui/EmptyState';
import { ROUTES } from '@/shared/constants/routes.constants';
import { useJohnnyLine } from '@/shared/hooks/useJohnnyLine';
import { ButtonLink } from '@/shared/components/ui/ButtonLink';

interface EmptyCartProps {
  /** Visitors are invited to sign in to fill the cart. */
  isGuest: boolean;
  onNavigate: () => void;
}

/** The original store's cart drawing, sized as an illustration. */
const EMPTY_CART_ILLUSTRATION = (
  <img src={emptyCartImage} alt="" width={96} height={96} className="size-24 opacity-80" />
);

export const EmptyCart = ({ isGuest, onNavigate }: EmptyCartProps) => {
  const johnnyLine = useJohnnyLine('emptyCart');

  if (isGuest) {
    return (
      <EmptyState
        media={EMPTY_CART_ILLUSTRATION}
        title="Entre para usar o carrinho"
        description="O carrinho fica salvo na sua conta, em qualquer dispositivo."
        className="h-full justify-center"
        action={
          <ButtonLink to={ROUTES.login} onClick={onNavigate}>
            Entrar
          </ButtonLink>
        }
      />
    );
  }

  return (
    <EmptyState
      media={EMPTY_CART_ILLUSTRATION}
      title="Seu carrinho está vazio"
      description="Escolha uma guitarra, um baixo ou um violão e ele aparece aqui."
      johnnyLine={johnnyLine}
      className="h-full justify-center"
      action={
        <ButtonLink to={ROUTES.catalog} onClick={onNavigate}>
          Ver instrumentos
        </ButtonLink>
      }
    />
  );
};
