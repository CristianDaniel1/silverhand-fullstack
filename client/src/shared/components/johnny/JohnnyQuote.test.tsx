import { render, screen } from '@testing-library/react';
import { describe, expect, test } from 'vitest';
import { JohnnyQuote } from './JohnnyQuote';

describe('JohnnyQuote', () => {
  test('reads the speaker and the line, not the decorative cursor', () => {
    const { container } = render(
      <JohnnyQuote line="Fechado. Agora vai lá e acorda os vizinhos." />,
    );

    expect(screen.getByRole('blockquote')).toHaveTextContent(
      'Johnny: Fechado. Agora vai lá e acorda os vizinhos.',
    );
    expect(container.querySelector('[aria-hidden="true"]')).toHaveClass('animate-caret');
  });
});
