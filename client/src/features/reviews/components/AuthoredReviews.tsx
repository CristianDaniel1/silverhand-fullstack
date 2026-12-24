import { Button } from '@/shared/components/ui/Button';
import { ButtonLink } from '@/shared/components/ui/ButtonLink';
import { EmptyState } from '@/shared/components/ui/EmptyState';
import { ErrorState } from '@/shared/components/ui/ErrorState';
import { Skeleton } from '@/shared/components/ui/Skeleton';
import { MY_ORDERS_ROUTE } from '@/shared/constants/routes.constants';
import { useJohnnyLine } from '@/shared/hooks/useJohnnyLine';
import { useAuthoredReviews } from '../hooks/queries/useAuthoredReviews';
import { AuthoredReviewCard } from './AuthoredReviewCard';

/** "Avaliações" tab of the profile: the reviews the user wrote. */
export const AuthoredReviews = () => {
  const { data, isPending, isError, refetch, hasNextPage, isFetchingNextPage, fetchNextPage } =
    useAuthoredReviews();
  const emptyLine = useJohnnyLine('noOwnReviews');

  if (isPending) {
    return (
      <div className="flex flex-col gap-3" aria-label="Carregando avaliações">
        <Skeleton className="h-24" />
        <Skeleton className="h-24" />
      </div>
    );
  }

  if (isError) {
    return (
      <ErrorState
        description="Não foi possível carregar suas avaliações."
        onRetry={() => void refetch()}
      />
    );
  }

  const reviews = data.pages.flatMap((page) => page.items);

  if (!reviews.length) {
    return (
      <EmptyState
        title="Nenhuma avaliação ainda"
        description="Depois de comprar um instrumento, avalie na página dele. Suas avaliações aparecem aqui."
        johnnyLine={emptyLine}
        action={<ButtonLink to={MY_ORDERS_ROUTE}>Ver meus pedidos</ButtonLink>}
      />
    );
  }

  return (
    <div className="flex flex-col gap-4">
      <ul className="flex flex-col gap-3">
        {reviews.map((review) => (
          <AuthoredReviewCard key={review.id} review={review} />
        ))}
      </ul>
      {hasNextPage && (
        <Button
          variant="secondary"
          isLoading={isFetchingNextPage}
          onClick={() => void fetchNextPage()}
          className="self-start"
        >
          Ver mais avaliações
        </Button>
      )}
    </div>
  );
};
