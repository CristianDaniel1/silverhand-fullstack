import { render, screen } from '@testing-library/react';
import { describe, expect, test } from 'vitest';
import { findAxeViolations } from '../../shared/testing/axe';
import { AuthLayout } from './AuthLayout';

describe('AuthLayout', () => {
  test("shows Johnny, his line and the page's form", async () => {
    const { container } = render(
      <AuthLayout johnnyLine="Da próxima, tenta anotar a senha, pode ser?">
        <h1>Esqueceu a senha?</h1>
      </AuthLayout>,
    );

    expect(screen.getByRole('img', { name: 'Johnny Silverhand' })).toBeInTheDocument();
    expect(screen.getByText('Da próxima, tenta anotar a senha, pode ser?')).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Esqueceu a senha?' })).toBeInTheDocument();
    expect(await findAxeViolations(container)).toEqual([]);
  });
});
