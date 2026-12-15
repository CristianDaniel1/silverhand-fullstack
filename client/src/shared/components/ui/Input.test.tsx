import { render, screen } from '@testing-library/react';
import { describe, expect, test } from 'vitest';
import { findAxeViolations } from '../../testing/axe';
import { Input } from './Input';

describe('Input', () => {
  test('is labelled and describes its hint and error', () => {
    render(<Input id="cep" label="CEP" hint="Só números" error="O CEP precisa ter 8 dígitos" />);

    const input = screen.getByLabelText('CEP');

    expect(input).toHaveAttribute('aria-invalid', 'true');
    expect(input).toHaveAccessibleDescription('Só números O CEP precisa ter 8 dígitos');
  });

  test('is not marked invalid without an error', () => {
    render(<Input id="email" label="E-mail" />);
    expect(screen.getByLabelText('E-mail')).not.toHaveAttribute('aria-invalid');
  });

  test('has no accessibility violations', async () => {
    const { container } = render(<Input id="name" label="Nome" error="Informe o nome" />);
    expect(await findAxeViolations(container)).toEqual([]);
  });
});
