import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, test, vi } from 'vitest';
import { Dialog } from './Dialog';

describe('Dialog', () => {
  test('opens as a labelled dialog and closes from its button', async () => {
    const handleClose = vi.fn();
    render(
      <Dialog isOpen onClose={handleClose} title="Cancelar pedido?" description="O estoque volta.">
        <p>Conteúdo</p>
      </Dialog>,
    );

    const dialog = screen.getByRole('dialog', { name: 'Cancelar pedido?' });
    expect(dialog).toHaveAttribute('open');
    expect(dialog).toHaveAccessibleDescription('O estoque volta.');

    await userEvent.click(screen.getByRole('button', { name: 'Fechar' }));

    expect(handleClose).toHaveBeenCalled();
  });

  test('stays closed while isOpen is false', () => {
    render(
      <Dialog isOpen={false} onClose={() => {}} title="Fechado">
        <p>Conteúdo</p>
      </Dialog>,
    );

    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });
});
