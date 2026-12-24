import { expect, test } from '@playwright/test';

test.describe('store behavior', () => {
  test('starts from one unit on each product and stops at the limit per item', async ({ page }) => {
    await page.goto('/instrumentos?categoria=guitarra');
    await page
      .getByRole('link', { name: /^Guitarra / })
      .first()
      .click();

    const quantity = page.getByRole('main').getByRole('status').first();
    const increase = page.getByRole('button', { name: 'Aumentar quantidade' });
    await expect(quantity).toHaveText('1');
    for (let units = 1; units < 10; units += 1) await increase.click();
    await expect(quantity).toHaveText('10');
    await expect(increase).toBeDisabled();

    const related = page
      .getByRole('region', { name: 'Da mesma família' })
      .getByRole('link')
      .first();
    const relatedName = await related.innerText();
    await related.click();
    await expect(page.getByRole('heading', { level: 1, name: relatedName })).toBeVisible();
    await expect(quantity).toHaveText('1');
  });

  test('opens the cart and the jukebox on the error page', async ({ page }) => {
    await page.goto('/pagina-que-nao-existe');
    await expect(page.getByRole('heading', { name: 'Página não encontrada' })).toBeVisible();

    await page.getByRole('button', { name: 'Abrir a jukebox' }).click();
    await expect(page.getByRole('region', { name: /Jukebox/ })).toBeVisible();

    await page.getByRole('button', { name: 'Abrir carrinho' }).click();
    await expect(page.getByRole('dialog', { name: 'Carrinho' })).toBeVisible();
  });

  test('goes home after signing in when the return address leaves the store', async ({ page }) => {
    await page.goto('/');
    await expect(page.getByRole('button', { name: 'Fã', exact: true })).toBeVisible();
    await page.evaluate(() => fetch('/api/v1/auth/logout', { method: 'POST' }));

    await page.goto(`/login?voltar=${encodeURIComponent('/\\evil.example')}`);
    await page.getByRole('button', { name: 'Entrar na conta demo' }).click();

    await expect(page).toHaveURL('/');
  });

  test('lets keyboard users skip to the content of the admin panel', async ({ page }) => {
    await page.goto('/admin');
    await expect(page.getByRole('heading', { name: 'Visão geral' })).toBeVisible();

    await page.keyboard.press('Tab');
    const skipLink = page.getByRole('link', { name: 'Pular para o conteúdo' });
    await expect(skipLink).toBeFocused();
    await page.keyboard.press('Enter');

    // The next Tab goes on from the content, past the header and the panel's menu.
    await page.keyboard.press('Tab');
    await expect(page.getByRole('main').locator(':focus')).toBeVisible();
  });
});
