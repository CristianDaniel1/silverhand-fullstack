import { screen } from '@testing-library/react';
import { describe, expect, test } from 'vitest';
import { findAxeViolations } from '../../testing/axe';
import { renderWithProviders } from '../../testing/render';
import { AuthBackdropLayout } from './AuthBackdropLayout';
import { AuthSplitLayout } from './AuthSplitLayout';

describe('account layouts', () => {
  test("the login shows the photo, Johnny's line and the form", async () => {
    const { container } = renderWithProviders(
      <AuthSplitLayout
        johnnyLine="Login, senha e atitude."
        imageSrc="/palco.webp"
        imageAlt="Guitarrista no palco"
      >
        <h1>Entrar</h1>
      </AuthSplitLayout>,
    );

    expect(screen.getByRole('img', { name: 'Guitarrista no palco' })).toBeInTheDocument();
    expect(screen.getByText('Login, senha e atitude.')).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Entrar' })).toBeInTheDocument();
    expect(await findAxeViolations(container)).toEqual([]);
  });

  test('the sign-up centers the form over a decorative photo', async () => {
    const { container } = renderWithProviders(
      <AuthBackdropLayout johnnyLine="Mais um pra banda." imageSrc="/show.webp">
        <h1>Criar conta</h1>
      </AuthBackdropLayout>,
    );

    expect(screen.queryByRole('img')).not.toBeInTheDocument();
    expect(screen.getByText('Mais um pra banda.')).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Criar conta' })).toBeInTheDocument();
    expect(await findAxeViolations(container)).toEqual([]);
  });
});
