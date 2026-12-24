import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router';
import { JohnnyQuote } from '@/shared/components/johnny/JohnnyQuote';
import { ErrorState } from '@/shared/components/ui/ErrorState';
import { Skeleton } from '@/shared/components/ui/Skeleton';
import { useJohnnyLine } from '@/shared/hooks/useJohnnyLine';
import { REVIEWS_SECTION_ID } from '../constants/reviews.constants';
import { useInstrumentReviews } from '../hooks/queries/useInstrumentReviews';
import { MyReviewPanel } from './MyReviewPanel';
import { ReviewList } from './ReviewList';
import { ReviewSummary } from './ReviewSummary';

interface InstrumentReviewsProps {
  instrumentId: number;
  /** Signed-in users see their own review or the form; visitors a sign-in link. */
  isSignedIn: boolean;
}

/** "Avaliações" section of the product page. */
export const InstrumentReviews = ({ instrumentId, isSignedIn }: InstrumentReviewsProps) => {
  const { data, isPending, isError, refetch, hasNextPage, isFetchingNextPage, fetchNextPage } =
    useInstrumentReviews(instrumentId);
  const noReviewsLine = useJohnnyLine('noReviews');
  const { hash } = useLocation();
  const sectionRef = useRef<HTMLElement>(null);

  // The router does not scroll to anchors (such as the return from "Entrar para avaliar"),
  // and the section only has its final height once the reviews are in.
  useEffect(() => {
    if (!isPending && hash === `#${REVIEWS_SECTION_ID}`) sectionRef.current?.scrollIntoView();
  }, [isPending, hash]);

  const renderContent = () => {
    if (isPending) {
      return (
        <div className="flex flex-col gap-4">
          <Skeleton className="h-24" />
          <Skeleton className="h-24" />
        </div>
      );
    }

    if (isError) {
      return (
        <ErrorState
          title="Não foi possível carregar as avaliações"
          onRetry={() => void refetch()}
          className="py-6"
        />
      );
    }

    const [firstPage] = data.pages;
    const reviews = data.pages.flatMap((page) => page.reviews.items);

    return (
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-[22rem_minmax(0,1fr)]">
        <div className="flex flex-col gap-8">
          {firstPage && <ReviewSummary summary={firstPage.summary} />}
          <MyReviewPanel instrumentId={instrumentId} isSignedIn={isSignedIn} />
        </div>
        {reviews.length > 0 ? (
          <ReviewList
            reviews={reviews}
            hasMore={hasNextPage}
            isLoadingMore={isFetchingNextPage}
            onLoadMore={() => void fetchNextPage()}
          />
        ) : (
          <div className="flex flex-col items-start gap-4">
            <p className="text-lg text-ink">Nenhuma avaliação ainda.</p>
            <p className="text-smoke">
              Quem comprar este instrumento pode contar aqui como ele soa.
            </p>
            <JohnnyQuote line={noReviewsLine} className="max-w-md" />
          </div>
        )}
      </div>
    );
  };

  return (
    <section
      ref={sectionRef}
      id={REVIEWS_SECTION_ID}
      aria-labelledby="reviews-title"
      className="flex scroll-mt-28 flex-col gap-8"
    >
      <h2 id="reviews-title" className="font-display text-3xl text-ink">
        Avaliações
      </h2>
      {renderContent()}
    </section>
  );
};
