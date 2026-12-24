import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, test, vi } from 'vitest';
import { findAxeViolations } from '@/shared/testing/axe';
import { RatingInput } from './RatingInput';

describe('RatingInput', () => {
  test('offers each rating as a named radio and reports the choice', async () => {
    const handleChange = vi.fn();
    render(<RatingInput id="rating" value={0} onChange={handleChange} />);

    expect(screen.getAllByRole('radio')).toHaveLength(5);
    await userEvent.click(screen.getByRole('radio', { name: '4 estrelas, Bom' }));

    expect(handleChange).toHaveBeenCalledWith(4);
  });

  test('moves between ratings with the arrow keys', async () => {
    const handleChange = vi.fn();
    render(<RatingInput id="rating" value={3} onChange={handleChange} />);

    await userEvent.tab();
    expect(screen.getByRole('radio', { name: '3 estrelas, Regular' })).toHaveFocus();
    await userEvent.keyboard('{ArrowRight}');

    expect(handleChange).toHaveBeenLastCalledWith(4);
  });

  test('shows the error and has no accessibility violations', async () => {
    const { container } = render(
      <RatingInput id="rating" value={0} onChange={vi.fn()} error="Escolha de 1 a 5 estrelas" />,
    );

    expect(screen.getByRole('alert')).toHaveTextContent('Escolha de 1 a 5 estrelas');
    expect(await findAxeViolations(container)).toEqual([]);
  });
});
