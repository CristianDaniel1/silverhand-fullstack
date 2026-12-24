import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createMemoryRouter, Link, Outlet, RouterProvider } from 'react-router';
import { describe, expect, test } from 'vitest';
import { NavigationProgress } from './NavigationProgress';

const Layout = () => (
  <>
    <NavigationProgress />
    <Link to="/lenta">Página lenta</Link>
    <Outlet />
  </>
);

describe('NavigationProgress', () => {
  test('says the next page is loading until it opens', async () => {
    let finishLoading = () => {};
    const pageData = new Promise<null>((resolve) => {
      finishLoading = () => resolve(null);
    });
    const router = createMemoryRouter([
      {
        path: '/',
        Component: Layout,
        children: [{ path: 'lenta', loader: () => pageData, Component: () => <h1>Chegou</h1> }],
      },
    ]);
    render(<RouterProvider router={router} />);

    await userEvent.click(screen.getByRole('link', { name: 'Página lenta' }));
    expect(screen.getByRole('status')).toBeEmptyDOMElement();
    expect(await screen.findByText('Carregando a página')).toBeInTheDocument();

    finishLoading();
    expect(await screen.findByRole('heading', { name: 'Chegou' })).toBeInTheDocument();
    expect(screen.getByRole('status')).toBeEmptyDOMElement();
  });
});
