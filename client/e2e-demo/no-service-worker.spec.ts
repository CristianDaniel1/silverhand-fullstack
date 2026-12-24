import { expect, test } from '@playwright/test';

// Some crawlers and private windows have no service workers; the store must not be blank there.
test.use({ serviceWorkers: 'block' });

test('the store works without a service worker', async ({ page }) => {
  await page.goto('/instrumentos?categoria=guitarra');
  await expect(page).toHaveTitle('SilverHand · Guitarras');

  await page
    .getByRole('button', { name: /^Adicionar .+ ao carrinho$/ })
    .first()
    .click();
  await expect(page.getByRole('button', { name: 'Abrir carrinho, 1 itens' })).toBeVisible();
});
