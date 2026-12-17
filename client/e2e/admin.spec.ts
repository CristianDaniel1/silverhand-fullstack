import { APPROVED_TEST_CARD, E2E_API_URL } from './fixtures/e2e.constants';
import { expect, test } from './fixtures/admin.fixture';

test.describe('admin panel', () => {
  test('an admin registers an instrument and the store shows it', async ({ adminPage }) => {
    // Unique per run, so repeated runs on the same database do not clash on the name.
    const name = `Guitarra Teste E2E ${Date.now()}`;

    await test.step('open the new instrument form from the panel', async () => {
      await adminPage.goto('/admin');
      await expect(adminPage.getByRole('heading', { name: 'Visão geral' })).toBeVisible();

      const sections = adminPage.getByRole('navigation', { name: 'Seções do painel' });
      await sections.getByRole('link', { name: 'Instrumentos' }).click();
      await adminPage.getByRole('link', { name: 'Novo instrumento' }).click();
      await expect(adminPage).toHaveURL('/admin/instrumentos/novo');
    });

    await test.step('fill and save the instrument', async () => {
      await adminPage.getByLabel('Nome', { exact: true }).fill(name);
      await adminPage.getByLabel('Marca').fill('SilverHand');
      await adminPage.getByLabel('Categoria').selectOption('GUITARRA');
      await adminPage.getByLabel('Preço (R$)').fill('2077');
      await adminPage.getByLabel('Estoque').fill('5');
      await adminPage.getByLabel('Nome 1').fill('Corpo');
      await adminPage.getByLabel('Valor 1').fill('Cromo escovado');
      await adminPage.getByRole('button', { name: 'Cadastrar instrumento' }).click();

      await expect(adminPage).toHaveURL(/\/admin\/instrumentos\/\d+$/);
      await expect(adminPage.getByRole('heading', { level: 1, name })).toBeVisible();
    });

    await test.step('find it in the store with its specs', async () => {
      await adminPage.getByRole('link', { name: 'Ver na loja' }).click();

      await expect(adminPage.getByRole('heading', { level: 1, name })).toBeVisible();
      const specs = adminPage.getByRole('region', { name: 'Especificações' });
      await expect(specs.getByRole('definition')).toHaveText('Cromo escovado');
    });
  });

  test('an admin ships a paid order and the customer sees it on the way', async ({
    adminPage,
    customer,
    request,
    browser,
  }) => {
    let orderId = '';

    await test.step('the customer buys a guitar with an approved card', async () => {
      // `request` is still signed in as the customer the fixture registered.
      const catalog = await request.get(`${E2E_API_URL}/instruments`, {
        params: { category: 'guitarra', limit: 1 },
      });
      const { items } = (await catalog.json()) as { items: { id: number }[] };
      const guitar = items[0];
      expect(guitar, 'the seed has guitars').toBeDefined();

      const addToCart = await request.post(`${E2E_API_URL}/cart/items`, {
        data: { instrumentId: guitar?.id, quantity: 1 },
      });
      expect(addToCart.ok(), await addToCart.text()).toBe(true);

      const order = await request.post(`${E2E_API_URL}/orders`, {
        data: { paymentMethod: 'CARD', card: APPROVED_TEST_CARD },
      });
      expect(order.ok(), await order.text()).toBe(true);
      orderId = ((await order.json()) as { id: string }).id;
    });

    await test.step('the admin finds the paid order and ships it', async () => {
      await adminPage.goto('/admin/pedidos?status=PAID');
      await adminPage.getByRole('link', { name: `#${orderId.slice(0, 8).toUpperCase()}` }).click();
      await expect(adminPage).toHaveURL(`/admin/pedidos/${orderId}`);

      await adminPage.getByRole('button', { name: 'Marcar como enviado' }).click();
      await expect(adminPage.getByRole('button', { name: 'Marcar como entregue' })).toBeVisible();
    });

    await test.step('the customer sees the order on the way', async () => {
      const customerContext = await browser.newContext();
      const customerPage = await customerContext.newPage();
      await customerPage.request.post(`${E2E_API_URL}/auth/login`, {
        data: { email: customer.email, password: customer.password },
      });

      await customerPage.goto(`/pedidos/${orderId}`);
      const timeline = customerPage.getByRole('list', { name: 'Andamento do pedido' });
      await expect(timeline.getByRole('listitem').filter({ hasText: 'Enviado' })).toHaveAttribute(
        'aria-current',
        'step',
      );
      await customerContext.close();
    });
  });
});
