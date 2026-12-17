import type { Page } from '@playwright/test';
import { expect, test } from './fixtures/admin.fixture';
import { expectNoA11yViolations } from './fixtures/axe';
import { APPROVED_TEST_CARD, E2E_API_URL } from './fixtures/e2e.constants';

/** Opens a page and waits until its main heading is on screen before checking it. */
const checkPage = async (page: Page, path: string, heading: string | RegExp) => {
  await page.goto(path);
  await expect(page.getByRole('heading', { level: 1, name: heading })).toBeVisible();
  await expectNoA11yViolations(page);
};

test.describe('accessibility (axe, WCAG 2.2 AA)', () => {
  test('public pages', async ({ page }) => {
    await checkPage(page, '/', /Silver/);
    await checkPage(page, '/instrumentos', 'Todos os instrumentos');
    await checkPage(page, '/qual-e-o-seu-som', 'Qual é o seu som?');
    await checkPage(page, '/login', /Entrar|Bem-vindo|login/i);
    await checkPage(page, '/cadastro', /conta/i);

    await page.goto('/instrumentos');
    await page
      .getByRole('link', { name: /^Guitarra / })
      .first()
      .click();
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
    await expectNoA11yViolations(page);

    await page.getByRole('button', { name: 'Abrir a jukebox', exact: true }).click();
    await expect(page.getByRole('region', { name: /Jukebox/ })).toBeVisible();
    await expectNoA11yViolations(page);
  });

  test('customer pages', async ({ page, customer }) => {
    await page.request.post(`${E2E_API_URL}/auth/login`, {
      data: { email: customer.email, password: customer.password },
    });
    const catalog = await page.request.get(`${E2E_API_URL}/instruments`, {
      params: { limit: 1 },
    });
    const [instrument] = ((await catalog.json()) as { items: { id: number }[] }).items;
    await page.request.post(`${E2E_API_URL}/cart/items`, {
      data: { instrumentId: instrument?.id, quantity: 1 },
    });

    await page.goto('/');
    await page.getByRole('button', { name: /^Abrir carrinho/ }).click();
    await expect(page.getByRole('dialog', { name: /Carrinho/ })).toBeVisible();
    await expectNoA11yViolations(page);

    await checkPage(page, '/checkout', /Finalizar|Checkout|Entrega/i);
    await checkPage(page, '/perfil', /Minha conta|Olá|perfil/i);

    const order = await page.request.post(`${E2E_API_URL}/orders`, {
      data: { paymentMethod: 'CARD', card: APPROVED_TEST_CARD },
    });
    const { id: orderId } = (await order.json()) as { id: string };
    await checkPage(page, `/pedidos/${orderId}`, /Pedido/);
  });

  test('admin pages', async ({ adminPage }) => {
    await checkPage(adminPage, '/admin', 'Visão geral');
    await checkPage(adminPage, '/admin/pedidos', 'Pedidos');
    await checkPage(adminPage, '/admin/instrumentos', 'Instrumentos');
    await checkPage(adminPage, '/admin/instrumentos/novo', 'Novo instrumento');
    await checkPage(adminPage, '/admin/usuarios', 'Usuários');

    await adminPage.goto('/admin/instrumentos');
    await adminPage.getByRole('table').getByRole('link').first().click();
    await expect(adminPage.getByRole('heading', { name: 'Fotos' })).toBeVisible();
    await expectNoA11yViolations(adminPage);
  });
});
