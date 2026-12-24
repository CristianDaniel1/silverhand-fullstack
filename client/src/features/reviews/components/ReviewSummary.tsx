import { RatingStars } from '@/shared/components/ui/RatingStars';
import { formatRating } from '@/shared/utils/format.utils';
import type { RatingSummary } from '../interfaces/review.interface';
import { reviewCountLabel } from '../utils/review-count.utils';

interface ReviewSummaryProps {
  summary: RatingSummary;
}

/** Average rating and how the reviews spread from 5 stars down to 1. */
export const ReviewSummary = ({ summary }: ReviewSummaryProps) => (
  <div className="flex flex-col gap-5">
    <div className="flex items-center gap-4">
      <p className="font-display text-5xl text-ink tabular-nums">{formatRating(summary.average)}</p>
      <div className="flex flex-col gap-1">
        <RatingStars rating={summary.average} size="lg" />
        <p className="text-sm text-smoke">{reviewCountLabel(summary.count)}</p>
      </div>
    </div>
    <ul className="flex flex-col gap-1.5">
      {summary.distribution.map(({ rating, count }) => {
        const sharePercent = summary.count ? (count / summary.count) * 100 : 0;

        return (
          <li key={rating} className="grid grid-cols-[4.5rem_1fr_2rem] items-center gap-3 text-sm">
            <span className="text-smoke">
              {rating} {rating === 1 ? 'estrela' : 'estrelas'}
            </span>
            <span aria-hidden="true" className="h-2 overflow-hidden rounded-full bg-paper-muted">
              <span className="block h-full bg-star" style={{ width: `${sharePercent}%` }} />
            </span>
            <span className="text-right text-ink tabular-nums">
              {count}
              <span className="sr-only"> {count === 1 ? 'avaliação' : 'avaliações'}</span>
            </span>
          </li>
        );
      })}
    </ul>
  </div>
);
