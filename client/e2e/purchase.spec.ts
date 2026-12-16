import { expect, test } from './fixtures/customer.fixture';

test.describe('purchase', () => {
  test('a customer finds a guitar, buys it with Pix and sees the order paid', async ({
    page,
    customer,
  }) => {
    await test.step('sign in', async () => {
      await page.goto('/login');
      await page.getByRole('textbox', { name: 'E-mail' }).fill(customer.email);
      await page.getByLabel('Senha', { exact: true }).fill(customer.password);
      await page.getByRole('button', { name: 'Entrar' }).click();
      await expect(page).toHaveURL('/');
    });

    await test.step('filter the catalog by category', async () => {
      const mainMenu = page.getByRole('navigation', { name: 'Principal' }).first();
      await mainMenu.getByRole('link', { name: 'Guitarras' }).click();

      await expect(page).toHaveURL('/instrumentos?categoria=guitarra');
      await expect(page.getByRole('heading', { level: 1, name: 'Guitarras' })).toBeVisible();
      await expect(page.getByRole('button', { name: 'Remover filtro Guitarras' })).toBeVisible();
    });

    await test.step('add a guitar to the cart', async () => {
      await page
        .getByRole('button', { name: /^Adicionar .+ ao carrinho$/ })
        .first()
        .click();

      await expect(page.getByRole('button', { name: 'Abrir carrinho, 1 itens' })).toBeVisible();
    });

    await test.step('go to checkout from the cart drawer', async () => {
      await page.getByRole('button', { name: /^Abrir carrinho/ }).click();
      const cart = page.getByRole('dialog', { name: 'Carrinho (1)' });
      await expect(cart).toBeVisible();
      await cart.getByRole('link', { name: 'Finalizar compra' }).click();

      await expect(page).toHaveURL('/checkout');
    });

    await test.step('confirm delivery, pick Pix and place the order', async () => {
      await page.getByRole('button', { name: 'Continuar para o pagamento' }).click();
      await expect(page).toHaveURL('/checkout?passo=pagamento');

      await expect(page.getByRole('radio', { name: /^Pix/ })).toBeChecked();
      await page.getByRole('button', { name: 'Revisar pedido' }).click();

      await expect(page.getByRole('heading', { name: 'Confere tudo?' })).toBeVisible();
      await expect(page.getByText('Desconto no Pix')).toBeVisible();
      await page.getByRole('button', { name: 'Confirmar pedido' }).click();
    });

    await test.step('pay the Pix and see the order paid', async () => {
      await expect(page).toHaveURL(/\/pedidos\/[\w-]+$/);
      await expect(page.getByLabel('Pix copia e cola')).not.toBeEmpty();

      await page.getByRole('button', { name: 'Simular pagamento' }).click();

      await expect(page.getByRole('heading', { name: 'Pedido confirmado' })).toBeVisible();
      await expect(page.getByText('Pago', { exact: true }).first()).toBeVisible();
      await expect(page.getByRole('button', { name: 'Abrir carrinho', exact: true })).toBeVisible();
    });
  });
});
