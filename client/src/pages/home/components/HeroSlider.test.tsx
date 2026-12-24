import { act, fireEvent, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest';
import { renderWithProviders } from '@/shared/testing/render';
import { AUTOPLAY_INTERVAL_MS } from '../constants/carousel.constants';
import { HERO_SLIDES } from '../data/hero-slides.data';
import { HeroSlider } from './HeroSlider';

const SLIDE_COUNT = HERO_SLIDES.length + 1;

const stubReducedMotion = (matches: boolean) =>
  vi.stubGlobal('matchMedia', () => ({ matches }) as MediaQueryList);

const expectSlide = (slide: number) =>
  expect(screen.getByText(/^Foto/).parentElement).toHaveTextContent(
    `Foto ${slide}/ de ${SLIDE_COUNT}`,
  );

const waitForAutoplay = () => act(() => vi.advanceTimersByTime(AUTOPLAY_INTERVAL_MS));

describe('HeroSlider', () => {
  beforeEach(() => {
    vi.useFakeTimers();
    stubReducedMotion(false);
  });

  afterEach(() => {
    vi.useRealTimers();
    vi.unstubAllGlobals();
  });

  test('changes with the arrows, wrapping around', () => {
    renderWithProviders(<HeroSlider />);
    expectSlide(1);

    fireEvent.click(screen.getByRole('button', { name: 'Foto anterior' }));
    expectSlide(SLIDE_COUNT);
    fireEvent.click(screen.getByRole('button', { name: 'Próxima foto' }));
    expectSlide(1);
  });

  test('plays by itself until it is paused', () => {
    renderWithProviders(<HeroSlider />);

    waitForAutoplay();
    expectSlide(2);

    fireEvent.click(screen.getByRole('button', { name: 'Pausar a troca automática' }));
    waitForAutoplay();
    expectSlide(2);
  });

  test('stays still for people who prefer reduced motion', () => {
    stubReducedMotion(true);
    renderWithProviders(<HeroSlider />);

    waitForAutoplay();

    expectSlide(1);
    expect(screen.getByRole('button', { name: 'Retomar a troca automática' })).toBeInTheDocument();
  });
});
