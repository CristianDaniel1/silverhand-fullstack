import { useEffect, useRef, useState, type FocusEvent, type PointerEvent } from 'react';

/** Time each slide stays on screen while the carousel plays. */
const AUTOPLAY_INTERVAL_MS = 6000;

/** Share of the carousel width a drag must cover to change the slide. */
const SWIPE_THRESHOLD = 0.15;

const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/**
 * Slide state for a looping carousel: arrows, autoplay (paused by the user or while keyboard
 * focus is inside, and off with reduced motion) and pointer dragging (mouse and touch).
 *
 * @param slideCount - Number of slides.
 */
export const useCarousel = (slideCount: number) => {
  const [slideIndex, setSlideIndex] = useState(0);
  const [isPausedByUser, setIsPausedByUser] = useState(prefersReducedMotion);
  const [isInteracting, setIsInteracting] = useState(false);
  const [dragOffset, setDragOffset] = useState(0);
  const dragStartX = useRef<number | undefined>(undefined);

  const isPlaying = !isPausedByUser && !isInteracting;

  const showPreviousSlide = () =>
    setSlideIndex((index) => (index === 0 ? slideCount - 1 : index - 1));

  const showNextSlide = () => setSlideIndex((index) => (index >= slideCount - 1 ? 0 : index + 1));

  // Restarts after every slide change, so a manual change gets a full interval too.
  useEffect(() => {
    if (!isPlaying) return;
    const timeoutId = window.setTimeout(
      () => setSlideIndex((index) => (index >= slideCount - 1 ? 0 : index + 1)),
      AUTOPLAY_INTERVAL_MS,
    );
    return () => window.clearTimeout(timeoutId);
  }, [isPlaying, slideIndex, slideCount]);

  const handlePointerDown = (event: PointerEvent<HTMLElement>) => {
    // Buttons and links inside the carousel keep their own clicks.
    if (event.button !== 0 || (event.target as HTMLElement).closest('a, button')) return;
    dragStartX.current = event.clientX;
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const handlePointerMove = (event: PointerEvent<HTMLElement>) => {
    if (dragStartX.current === undefined) return;
    setDragOffset(event.clientX - dragStartX.current);
  };

  const finishDrag = (event: PointerEvent<HTMLElement>) => {
    if (dragStartX.current === undefined) return;
    const dragShare = dragOffset / event.currentTarget.clientWidth;
    if (dragShare <= -SWIPE_THRESHOLD) showNextSlide();
    if (dragShare >= SWIPE_THRESHOLD) showPreviousSlide();
    dragStartX.current = undefined;
    setDragOffset(0);
  };

  return {
    slideIndex,
    dragOffset,
    isDragging: dragOffset !== 0,
    isPausedByUser,
    toggleAutoplay: () => setIsPausedByUser((wasPaused) => !wasPaused),
    showPreviousSlide,
    showNextSlide,
    /** Spread on the carousel element. */
    interactionHandlers: {
      onPointerDown: handlePointerDown,
      onPointerMove: handlePointerMove,
      onPointerUp: finishDrag,
      onPointerCancel: finishDrag,
      // Only keyboard focus pauses: a mouse click leaves focus behind on a button or link.
      onFocus: (event: FocusEvent<HTMLElement>) =>
        setIsInteracting(event.target.matches(':focus-visible')),
      onBlur: () => setIsInteracting(false),
    },
  };
};
