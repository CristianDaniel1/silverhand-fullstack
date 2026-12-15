import { render, screen } from '@testing-library/react';
import { describe, expect, test } from 'vitest';
import { JohnnyQuote } from './JohnnyQuote';

describe('JohnnyQuote', () => {
  test('reads the line and the signature, not the decorative cursor', () => {
    const { container } = render(
      <JohnnyQuote line="Fechado. Agora vai lá e acorda os vizinhos." />,
    );

    expect(screen.getByText('Fechado. Agora vai lá e acorda os vizinhos.')).toBeInTheDocument();
    expect(screen.getByText('— J.')).toBeInTheDocument();
    expect(container.querySelector('[aria-hidden="true"]')).toHaveClass('animate-caret');
  });
});
