import { Button } from '@/shared/components/ui/Button';
import type { Review } from '../interfaces/review.interface';
import { ReviewCard } from './ReviewCard';

interface ReviewListProps {
  reviews: Review[];
  hasMore: boolean;
  isLoadingMore: boolean;
  onLoadMore: () => void;
}

export const ReviewList = ({ reviews, hasMore, isLoadingMore, onLoadMore }: ReviewListProps) => (
  <div className="flex flex-col gap-6">
    <ul className="flex flex-col divide-y divide-line">
      {reviews.map((review) => (
        <li key={review.id} className="py-5 first:pt-0">
          <ReviewCard review={review} />
        </li>
      ))}
    </ul>
    {hasMore && (
      <Button
        variant="secondary"
        isLoading={isLoadingMore}
        onClick={onLoadMore}
        className="self-start"
      >
        Ver mais avaliações
      </Button>
    )}
  </div>
);
