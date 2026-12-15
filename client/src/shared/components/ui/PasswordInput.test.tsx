import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, test } from 'vitest';
import { PasswordInput } from './PasswordInput';

describe('PasswordInput', () => {
  test('shows and hides the password', async () => {
    render(<PasswordInput id="password" label="Senha" />);

    const input = screen.getByLabelText('Senha');
    const toggle = screen.getByRole('button', { name: 'Mostrar senha' });
    expect(input).toHaveAttribute('type', 'password');

    await userEvent.click(toggle);

    expect(input).toHaveAttribute('type', 'text');
    expect(screen.getByRole('button', { name: 'Ocultar senha' })).toBeInTheDocument();
  });
});
