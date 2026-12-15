import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, test, vi } from 'vitest';
import { findAxeViolations } from '../../testing/axe';
import { Button } from './Button';

describe('Button', () => {
  test('is a native button that runs its action', async () => {
    const handleClick = vi.fn();
    render(<Button onClick={handleClick}>Comprar</Button>);

    await userEvent.click(screen.getByRole('button', { name: 'Comprar' }));

    expect(handleClick).toHaveBeenCalledOnce();
    expect(screen.getByRole('button')).toHaveAttribute('type', 'button');
  });

  test('blocks clicks and announces progress while loading', async () => {
    const handleClick = vi.fn();
    render(
      <Button isLoading onClick={handleClick}>
        Salvar
      </Button>,
    );

    const button = screen.getByRole('button', { name: /Salvar/ });
    await userEvent.click(button);

    expect(button).toBeDisabled();
    expect(button).toHaveAttribute('aria-busy', 'true');
    expect(screen.getByRole('status')).toHaveTextContent('Processando');
    expect(handleClick).not.toHaveBeenCalled();
  });

  test('has no accessibility violations', async () => {
    const { container } = render(<Button variant="secondary">Ver detalhes</Button>);
    expect(await findAxeViolations(container)).toEqual([]);
  });
});
