import { RatingStars } from '@/shared/components/ui/RatingStars';
import { formatDateLong } from '@/shared/utils/format.utils';
import type { Review } from '../interfaces/review.interface';

interface ReviewCardProps {
  review: Review;
}

export const ReviewCard = ({ review }: ReviewCardProps) => (
  <article className="flex flex-col gap-2">
    <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
      <RatingStars rating={review.rating} size="sm" />
      <p className="min-w-0 font-semibold text-ink">{review.authorName}</p>
      <p className="text-sm text-smoke">
        <time dateTime={review.createdAt}>{formatDateLong(review.createdAt)}</time>
        <span aria-hidden="true"> · </span>
        Compra verificada
      </p>
    </div>
    {review.comment && <p className="leading-relaxed text-ink">{review.comment}</p>}
  </article>
);
