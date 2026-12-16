import { screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { http, HttpResponse } from 'msw';
import { describe, expect, test } from 'vitest';
import { findAxeViolations } from '@/shared/testing/axe';
import { LocationDisplay } from '@/shared/testing/LocationDisplay';
import { API_URL, server } from '@/shared/testing/msw/server';
import { renderWithProviders } from '@/shared/testing/render';
import { Header } from './Header';

const answerAsVisitor = () =>
  server.use(
    http.get(`${API_URL}/auth/check`, () =>
      HttpResponse.json({ error: 'Faça login' }, { status: 401 }),
    ),
    http.get(`${API_URL}/cart`, () => HttpResponse.json({ error: 'Faça login' }, { status: 401 })),
  );

describe('Header', () => {
  test('marks the open category and searches the catalog', async () => {
    answerAsVisitor();
    const { container } = renderWithProviders(
      <>
        <Header />
        <LocationDisplay />
      </>,
      { route: '/instrumentos?categoria=violao' },
    );

    const [mainMenu] = screen.getAllByRole('navigation', { name: 'Principal' });
    if (!mainMenu) throw new Error('Main menu not rendered');
    expect(within(mainMenu).getByRole('link', { name: 'Violões' })).toHaveAttribute(
      'aria-current',
      'page',
    );
    expect(await screen.findByRole('link', { name: 'Entrar' })).toBeInTheDocument();

    await userEvent.type(
      screen.getByRole('searchbox', { name: 'Buscar instrumentos' }),
      'telecaster{Enter}',
    );
    expect(screen.getByTestId('location')).toHaveTextContent('/instrumentos?q=telecaster');
    expect(await findAxeViolations(container)).toEqual([]);
  });

  test('opens the side menu on small screens and closes it after navigating', async () => {
    answerAsVisitor();
    renderWithProviders(<Header />);

    await userEvent.click(screen.getByRole('button', { name: 'Abrir menu' }));
    const menu = screen.getByRole('dialog', { name: 'Menu' });
    await userEvent.click(within(menu).getByRole('link', { name: 'Guitarras' }));

    expect(menu).not.toHaveAttribute('open');
  });
});
