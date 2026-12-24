import { Link } from 'react-router';
import { RatingStars } from '@/shared/components/ui/RatingStars';
import { instrumentRoute } from '@/shared/constants/routes.constants';
import { formatDateLong } from '@/shared/utils/format.utils';
import { REVIEWS_SECTION_ID } from '../constants/reviews.constants';
import type { AuthoredReview } from '../interfaces/review.interface';

interface AuthoredReviewCardProps {
  review: AuthoredReview;
}

/** A review of the profile's list: the instrument, the stars and a link to edit it. */
export const AuthoredReviewCard = ({ review }: AuthoredReviewCardProps) => {
  const { instrument } = review;
  const productPath = instrumentRoute(instrument.slug);

  return (
    <li className="flex gap-4 rounded-sm border border-line bg-paper p-4">
      <Link
        to={productPath}
        tabIndex={-1}
        aria-hidden="true"
        className="size-16 shrink-0 overflow-hidden rounded-sm bg-paper-muted shadow-sm"
      >
        {instrument.image && (
          <img
            src={instrument.image}
            alt=""
            width={64}
            height={64}
            loading="lazy"
            className="size-full object-cover"
          />
        )}
      </Link>
      <div className="flex min-w-0 flex-1 flex-col gap-1.5">
        <h3 className="line-clamp-2 text-ink">
          <Link to={productPath} className="hover:text-ember-deep">
            {instrument.name}
          </Link>
        </h3>
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
          <RatingStars rating={review.rating} size="sm" />
          <time dateTime={review.createdAt} className="text-sm text-smoke">
            {formatDateLong(review.createdAt)}
          </time>
        </div>
        {review.comment && <p className="leading-relaxed text-ink">{review.comment}</p>}
        <Link
          to={`${productPath}#${REVIEWS_SECTION_ID}`}
          className="w-fit text-sm font-semibold text-ember-deep underline-offset-4 hover:underline"
        >
          Editar na página do produto
          <span className="sr-only">: {instrument.name}</span>
        </Link>
      </div>
    </li>
  );
};
