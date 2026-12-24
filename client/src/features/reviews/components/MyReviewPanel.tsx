import { useState } from 'react';
import { useLocation } from 'react-router';
import { ButtonLink } from '@/shared/components/ui/ButtonLink';
import { Button } from '@/shared/components/ui/Button';
import { Skeleton } from '@/shared/components/ui/Skeleton';
import { loginRouteReturningTo } from '@/shared/utils/redirect.utils';
import { REVIEWS_SECTION_ID } from '../constants/reviews.constants';
import { useMyReview } from '../hooks/queries/useMyReview';
import { DeleteReviewButton } from './DeleteReviewButton';
import { ReviewCard } from './ReviewCard';
import { ReviewForm } from './ReviewForm';

interface MyReviewPanelProps {
  instrumentId: number;
  isSignedIn: boolean;
}

/** What the user can do: sign in, learn that only buyers review, write or manage their review. */
export const MyReviewPanel = ({ instrumentId, isSignedIn }: MyReviewPanelProps) => {
  const { pathname } = useLocation();
  const { data: myReview, isPending, isError } = useMyReview(instrumentId, isSignedIn);
  const [isEditing, setIsEditing] = useState(false);

  if (!isSignedIn) {
    return (
      <div className="flex flex-col items-start gap-3 rounded-control bg-paper-muted p-5">
        <p className="text-ink">Comprou este instrumento? Entre na sua conta para avaliar.</p>
        <ButtonLink
          to={loginRouteReturningTo(`${pathname}#${REVIEWS_SECTION_ID}`)}
          variant="outline"
          size="sm"
        >
          Entrar para avaliar
        </ButtonLink>
      </div>
    );
  }

  if (isPending) return <Skeleton className="h-28" />;
  if (isError) return null;

  const { canReview, review } = myReview;

  if (review && !isEditing) {
    return (
      <div className="flex flex-col gap-3 rounded-control border border-line p-5">
        <h3 className="font-semibold text-ink">Sua avaliação</h3>
        <ReviewCard review={review} />
        <div className="flex gap-2">
          <Button variant="secondary" size="sm" onClick={() => setIsEditing(true)}>
            Editar
          </Button>
          <DeleteReviewButton instrumentId={instrumentId} />
        </div>
      </div>
    );
  }

  if (!canReview) {
    return (
      <p className="rounded-control bg-paper-muted p-5 text-smoke">
        Só quem comprou este instrumento pode avaliá-lo. Assim toda nota aqui vem de quem tocou nele
        de verdade.
      </p>
    );
  }

  return (
    <div className="flex flex-col gap-4 rounded-control border border-line p-5">
      <h3 className="font-semibold text-ink">
        {review ? 'Editar sua avaliação' : 'Avalie este instrumento'}
      </h3>
      <ReviewForm
        instrumentId={instrumentId}
        review={review ?? undefined}
        onSaved={() => setIsEditing(false)}
        onCancel={review ? () => setIsEditing(false) : undefined}
      />
    </div>
  );
};
