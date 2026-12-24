import { StarIcon } from '../icons/StarIcon';
import { cn } from '../../lib/cn';
import { formatRating } from '../../utils/format.utils';
import { MAX_STARS } from './constants/rating-stars.constants';
import type { RatingStarsSize } from './interfaces/rating-stars.interface';
import { STAR_SIZE_CLASSES } from './styles/rating-stars.styles';

const STAR_KEYS = Array.from({ length: MAX_STARS }, (_, index) => `star-${index + 1}`);

interface RatingStarsProps {
  /** From 0 to 5; fractions fill part of a star. */
  rating: number;
  size?: RatingStarsSize;
  /** Replaces the spoken rating, such as "Sem avaliações" for an instrument nobody rated. */
  label?: string;
  className?: string;
}

/**
 * Read-only stars. A row of gold stars is clipped to the rating over a row of empty ones,
 * so 4.5 shows four and a half stars. Screen readers get the number instead.
 */
export const RatingStars = ({ rating, size = 'md', label, className }: RatingStarsProps) => {
  const clampedRating = Math.min(MAX_STARS, Math.max(0, rating));
  const filledPercent = (clampedRating / MAX_STARS) * 100;
  const starClasses = cn('shrink-0', STAR_SIZE_CLASSES[size]);

  return (
    <span
      role="img"
      aria-label={label ?? `Nota ${formatRating(clampedRating)} de ${MAX_STARS}`}
      className={cn('relative inline-flex w-fit', className)}
    >
      <span className="flex text-chrome">
        {STAR_KEYS.map((key) => (
          <StarIcon key={key} className={starClasses} />
        ))}
      </span>
      <span
        className="absolute inset-y-0 left-0 flex overflow-hidden text-star"
        style={{ width: `${filledPercent}%` }}
      >
        {STAR_KEYS.map((key) => (
          <StarIcon key={key} className={starClasses} />
        ))}
      </span>
    </span>
  );
};
