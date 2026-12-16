import { EmptyState } from '@/shared/components/ui/EmptyState';
import { ROUTES } from '@/shared/constants/routes.constants';
import { useJohnnyLine } from '@/shared/hooks/useJohnnyLine';
import { ButtonLink } from '@/shared/components/ui/ButtonLink';

interface EmptyCartProps {
  /** Visitors are invited to sign in to fill the cart. */
  isGuest: boolean;
  onNavigate: () => void;
}

export const EmptyCart = ({ isGuest, onNavigate }: EmptyCartProps) => {
  const johnnyLine = useJohnnyLine('emptyCart');

  if (isGuest) {
    return (
      <EmptyState
        title="Entre para usar o carrinho"
        description="O carrinho fica salvo na sua conta, em qualquer dispositivo."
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
      title="Seu carrinho está vazio"
      johnnyLine={johnnyLine}
      action={
        <ButtonLink to={ROUTES.catalog} onClick={onNavigate}>
          Ver instrumentos
        </ButtonLink>
      }
    />
  );
};
