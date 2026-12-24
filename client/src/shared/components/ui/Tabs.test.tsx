import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, test } from 'vitest';
import { findAxeViolations } from '../../testing/axe';
import { Tabs } from './Tabs';

const TABS = [
  { id: 'orders', label: 'Pedidos', content: <p>Lista de pedidos</p> },
  { id: 'data', label: 'Dados', content: <p>Seus dados</p> },
  { id: 'security', label: 'Segurança', content: <p>Troca de senha</p> },
];

describe('Tabs', () => {
  test('shows only the active panel', () => {
    render(<Tabs label="Perfil" tabs={TABS} />);

    expect(screen.getByRole('tab', { name: 'Pedidos' })).toHaveAttribute('aria-selected', 'true');
    expect(screen.getByRole('tabpanel', { name: 'Pedidos' })).toHaveTextContent('Lista de pedidos');
    expect(screen.queryByText('Seus dados')).not.toBeInTheDocument();
  });

  test('mounts a tab when it is first opened and keeps what was typed in it', async () => {
    const tabs = [
      { id: 'orders', label: 'Pedidos', content: <p>Lista de pedidos</p> },
      { id: 'data', label: 'Dados', content: <input aria-label="Nome" /> },
    ];
    render(<Tabs label="Perfil" tabs={tabs} />);

    await userEvent.click(screen.getByRole('tab', { name: 'Dados' }));
    await userEvent.type(screen.getByLabelText('Nome'), 'Johnny');
    await userEvent.click(screen.getByRole('tab', { name: 'Pedidos' }));
    await userEvent.click(screen.getByRole('tab', { name: 'Dados' }));

    expect(screen.getByLabelText('Nome')).toHaveValue('Johnny');
  });

  test('moves between tabs with the arrow keys, Home and End', async () => {
    render(<Tabs label="Perfil" tabs={TABS} />);

    await userEvent.click(screen.getByRole('tab', { name: 'Pedidos' }));
    await userEvent.keyboard('{ArrowRight}');
    expect(screen.getByRole('tab', { name: 'Dados' })).toHaveFocus();
    expect(screen.getByRole('tab', { name: 'Dados' })).toHaveAttribute('aria-selected', 'true');

    await userEvent.keyboard('{End}');
    expect(screen.getByRole('tab', { name: 'Segurança' })).toHaveFocus();

    await userEvent.keyboard('{ArrowRight}');
    expect(screen.getByRole('tab', { name: 'Pedidos' })).toHaveFocus();
  });

  test('has no accessibility violations', async () => {
    const { container } = render(<Tabs label="Perfil" tabs={TABS} />);
    expect(await findAxeViolations(container)).toEqual([]);
  });
});
