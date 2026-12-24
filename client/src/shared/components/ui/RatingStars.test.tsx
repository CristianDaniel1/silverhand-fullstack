import { render, screen } from '@testing-library/react';
import { describe, expect, test } from 'vitest';
import { RatingStars } from './RatingStars';

describe('RatingStars', () => {
  test('announces the rating as a number', () => {
    render(<RatingStars rating={4.5} />);
    expect(screen.getByRole('img', { name: 'Nota 4,5 de 5' })).toBeInTheDocument();
  });

  test('keeps the rating within the scale', () => {
    render(<RatingStars rating={7} />);
    expect(screen.getByRole('img', { name: 'Nota 5,0 de 5' })).toBeInTheDocument();
  });
});
