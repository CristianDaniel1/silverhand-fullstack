import { zodResolver } from '@hookform/resolvers/zod';
import { Controller, useForm, useWatch } from 'react-hook-form';
import { Button } from '@/shared/components/ui/Button';
import { Textarea } from '@/shared/components/ui/Textarea';
import { REVIEW_COMMENT_MAX_LENGTH } from '../constants/reviews.constants';
import { useSaveReview } from '../hooks/mutations/useSaveReview';
import type { Review } from '../interfaces/review.interface';
import { ReviewFormSchema, type ReviewFormValues } from '../schemas/review-form.schema';
import { RatingInput } from './RatingInput';

interface ReviewFormProps {
  instrumentId: number;
  /** The review being edited; absent when writing a new one. */
  review?: Review;
  onSaved: () => void;
  /** Shows a "Cancelar" button (when editing). */
  onCancel?: () => void;
}

/** Rating and optional comment. Saving again edits the same review. */
export const ReviewForm = ({ instrumentId, review, onSaved, onCancel }: ReviewFormProps) => {
  const { mutate: save, isPending } = useSaveReview(Boolean(review));
  const {
    control,
    register,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm<ReviewFormValues>({
    resolver: zodResolver(ReviewFormSchema),
    defaultValues: { rating: review?.rating ?? 0, comment: review?.comment ?? '' },
  });
  const commentLength = useWatch({ control, name: 'comment' }).length;

  const submitReview = ({ rating, comment }: ReviewFormValues) =>
    save(
      { instrumentId, rating, comment },
      {
        onSuccess: onSaved,
        onError: (error) =>
          setError('root', { message: error.message || 'Não foi possível salvar a avaliação' }),
      },
    );

  return (
    <form onSubmit={handleSubmit(submitReview)} noValidate className="flex flex-col gap-5">
      <Controller
        control={control}
        name="rating"
        render={({ field }) => (
          <RatingInput
            id="review-rating"
            value={field.value}
            onChange={field.onChange}
            error={errors.rating?.message}
          />
        )}
      />
      <Textarea
        id="review-comment"
        label="Comentário (opcional)"
        hint={`Conte como é tocar nele. ${commentLength}/${REVIEW_COMMENT_MAX_LENGTH} caracteres.`}
        maxLength={REVIEW_COMMENT_MAX_LENGTH}
        error={errors.comment?.message}
        {...register('comment')}
      />
      {errors.root?.message && (
        <p role="alert" className="font-medium text-danger">
          {errors.root.message}
        </p>
      )}
      <div className="flex flex-wrap gap-3">
        <Button type="submit" isLoading={isPending}>
          {review ? 'Salvar alterações' : 'Publicar avaliação'}
        </Button>
        {onCancel && (
          <Button type="button" variant="ghost" onClick={onCancel}>
            Cancelar
          </Button>
        )}
      </div>
    </form>
  );
};
