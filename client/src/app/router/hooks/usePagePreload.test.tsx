import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import type { RouteObject } from 'react-router';
import { describe, expect, test, vi } from 'vitest';
import { usePagePreload } from './usePagePreload';

const loadProfile = vi.fn(async () => ({ Component: () => null }));
const loadOrder = vi.fn(async () => ({ Component: () => null }));
const routes: RouteObject[] = [
  {
    path: '/',
    children: [
      { path: 'perfil', lazy: loadProfile },
      { path: 'pedidos/:orderId', lazy: loadOrder },
    ],
  },
];

const Links = () => {
  usePagePreload(routes);
  return (
    <>
      <a href="/perfil">Perfil</a>
      <a href="/pedidos/42">Pedido</a>
      <a href="https://example.com/perfil">Outro site</a>
    </>
  );
};

describe('usePagePreload', () => {
  test('downloads the page of a link that is hovered or focused, and only that one', async () => {
    render(<Links />);

    await userEvent.hover(screen.getByRole('link', { name: 'Outro site' }));
    expect(loadProfile).not.toHaveBeenCalled();

    await userEvent.hover(screen.getByRole('link', { name: 'Perfil' }));
    expect(loadProfile).toHaveBeenCalled();
    expect(loadOrder).not.toHaveBeenCalled();

    screen.getByRole('link', { name: 'Pedido' }).focus();
    expect(loadOrder).toHaveBeenCalled();
  });
});
