import { useState } from 'react';
import { StarIcon } from '@/shared/components/icons/StarIcon';
import { cn } from '@/shared/lib/cn';
import { RATING_LABELS, RATING_VALUES, type RatingValue } from '../data/rating-labels.data';

interface RatingInputProps {
  /** Used for the radio group name and the ids of its messages. */
  id: string;
  /** Chosen rating; 0 while none is chosen. */
  value: number;
  onChange: (rating: RatingValue) => void;
  error?: string;
}

const isRatingValue = (rating: number): rating is RatingValue =>
  RATING_VALUES.some((ratingValue) => ratingValue === rating);

/**
 * Star picker built on native radios: arrow keys move between ratings and screen readers
 * hear "4 estrelas, Bom". Hovering previews the rating before the click.
 */
export const RatingInput = ({ id, value, onChange, error }: RatingInputProps) => {
  const [previewRating, setPreviewRating] = useState<number>();
  const shownRating = previewRating ?? value;
  const errorId = `${id}-error`;

  return (
    <fieldset aria-describedby={error ? errorId : undefined} className="flex flex-col gap-1.5">
      <legend className="mb-1.5 font-semibold text-ink">Sua nota</legend>
      <div className="flex items-center gap-3">
        <div className="flex" onMouseLeave={() => setPreviewRating(undefined)}>
          {RATING_VALUES.map((rating) => (
            <label
              key={rating}
              onMouseEnter={() => setPreviewRating(rating)}
              className="cursor-pointer rounded-control p-0.5 has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-ember"
            >
              <input
                type="radio"
                name={id}
                value={rating}
                checked={value === rating}
                onChange={() => onChange(rating)}
                aria-invalid={Boolean(error) || undefined}
                className="sr-only"
              />
              <span className="sr-only">
                {rating === 1 ? '1 estrela' : `${rating} estrelas`}, {RATING_LABELS[rating]}
              </span>
              <StarIcon
                className={cn(
                  'size-8 transition-colors',
                  rating <= shownRating ? 'text-star' : 'text-chrome',
                )}
              />
            </label>
          ))}
        </div>
        {isRatingValue(shownRating) && (
          <span aria-hidden="true" className="text-sm font-semibold text-smoke">
            {RATING_LABELS[shownRating]}
          </span>
        )}
      </div>
      {error && (
        <p id={errorId} role="alert" className="text-sm font-medium text-danger">
          {error}
        </p>
      )}
    </fieldset>
  );
};
