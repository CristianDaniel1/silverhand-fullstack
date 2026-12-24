import { expect, test } from '@playwright/test';

test.describe('demo mode (no API)', () => {
  test('starts signed in, buys with Pix, sees the order paid and reviews it', async ({ page }) => {
    let guitarName = '';

    await test.step('open the store, already signed in', async () => {
      await page.goto('/');
      await expect(page.getByText('Modo demo:')).toBeVisible();
      // The account menu shows the first name of the demo account.
      await expect(page.getByRole('button', { name: 'Fã', exact: true })).toBeVisible();
    });

    await test.step('add a guitar and check out with Pix', async () => {
      await page.goto('/instrumentos?categoria=guitarra');
      const addButton = page.getByRole('button', { name: /^Adicionar .+ ao carrinho$/ }).first();
      const label = (await addButton.getAttribute('aria-label')) ?? '';
      guitarName = label.replace(/^Adicionar /, '').replace(/ ao carrinho$/, '');
      await addButton.click();
      await expect(page.getByRole('button', { name: 'Abrir carrinho, 1 itens' })).toBeVisible();

      await page.goto('/checkout');
      await page.getByRole('button', { name: 'Continuar para o pagamento' }).click();
      await page.getByRole('button', { name: 'Revisar pedido' }).click();
      await expect(page.getByText('Desconto no Pix')).toBeVisible();
      await page.getByRole('button', { name: 'Confirmar pedido' }).click();
    });

    await test.step('pay the Pix', async () => {
      await expect(page).toHaveURL(/\/pedidos\/[\w-]+$/);
      await page.getByRole('button', { name: 'Simular pagamento' }).click();
      await expect(page.getByRole('heading', { name: 'Pedido confirmado' })).toBeVisible();
    });

    await test.step('the order survives a reload', async () => {
      await page.reload();
      await expect(page.getByRole('heading', { name: 'Pedido confirmado' })).toBeVisible();
    });

    await test.step('review the guitar it bought', async () => {
      await page.goto('/instrumentos?categoria=guitarra');
      await page.getByRole('link', { name: guitarName, exact: true }).click();

      const reviews = page.getByRole('region', { name: 'Avaliações' });
      // Click the star, as people do; the radio itself is visually hidden.
      const fiveStars = reviews.getByRole('radio', { name: '5 estrelas, Excelente' });
      await fiveStars.locator('xpath=..').click();
      await expect(fiveStars).toBeChecked();
      await reviews.getByLabel('Comentário (opcional)').fill('Comprei, toquei alto e aprovei.');
      await reviews.getByRole('button', { name: 'Publicar avaliação' }).click();

      await expect(reviews.getByRole('heading', { name: 'Sua avaliação' })).toBeVisible();
      await expect(reviews.getByText('Comprei, toquei alto e aprovei.')).toHaveCount(2);

      await page.goto('/perfil?aba=avaliacoes');
      const myReviews = page.getByRole('tabpanel', { name: 'Avaliações' });
      await expect(myReviews.getByRole('link', { name: guitarName, exact: true })).toBeVisible();
      await expect(myReviews.getByText('Comprei, toquei alto e aprovei.')).toBeVisible();
    });
  });

  test('survives a hard reload, which skips the service worker', async ({ page }) => {
    await page.goto('/perfil');
    await expect(page.getByRole('button', { name: 'Fã', exact: true })).toBeVisible();

    // Same as Ctrl+Shift+R: the page loads without the mock API in control. MSW reloads it once
    // so the worker takes over again, instead of letting requests reach the static host.
    const devTools = await page.context().newCDPSession(page);
    await devTools.send('Network.enable');
    await devTools.send('Network.setBypassServiceWorker', { bypass: true });
    const uncontrolledLoad = page.waitForEvent('load');
    await page.reload({ waitUntil: 'commit' });
    await uncontrolledLoad;
    await devTools.send('Network.setBypassServiceWorker', { bypass: false });

    await expect
      .poll(() => page.evaluate(() => navigator.serviceWorker.controller !== null))
      .toBe(true);
    await expect(page).toHaveURL('/perfil');
    await expect(page.getByRole('button', { name: 'Fã', exact: true })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Algo deu errado' })).toBeHidden();
  });

  test('the same account runs the admin panel', async ({ page }) => {
    await page.goto('/admin');
    await expect(page.getByRole('heading', { name: 'Visão geral' })).toBeVisible();
    await expect(page.getByRole('link', { name: /Pagos, a enviar/ })).toContainText('1');

    await page.goto('/admin/pedidos?status=PAID');
    await page.getByRole('table').getByRole('link').first().click();
    await page.getByRole('button', { name: 'Marcar como enviado' }).click();
    await expect(page.getByRole('button', { name: 'Marcar como entregue' })).toBeVisible();
  });

  test('signs out, signs back in with the shortcut and resets the demo', async ({ page }) => {
    await page.goto('/login');
    await expect(page).toHaveURL('/perfil');

    await page.evaluate(() => fetch('/api/v1/auth/logout', { method: 'POST' }));
    await page.goto('/login');
    await page.getByRole('button', { name: 'Entrar na conta demo' }).click();
    await expect(page).toHaveURL('/');

    await page
      .getByRole('button', { name: /^Adicionar .+ ao carrinho$/ })
      .first()
      .click();
    await expect(page.getByRole('button', { name: 'Abrir carrinho, 1 itens' })).toBeVisible();

    // The reset reloads the page: the account comes back signed in, with an empty cart.
    await page.getByRole('button', { name: 'Resetar demo' }).click();
    await expect(page.getByRole('button', { name: 'Abrir carrinho', exact: true })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Fã', exact: true })).toBeVisible();
  });

  test('a declined test card keeps the order awaiting payment', async ({ page }) => {
    await page.goto('/instrumentos?categoria=violao');
    await page
      .getByRole('button', { name: /^Adicionar .+ ao carrinho$/ })
      .first()
      .click();
    await expect(page.getByRole('button', { name: 'Abrir carrinho, 1 itens' })).toBeVisible();
    await page.goto('/checkout');
    await page.getByRole('button', { name: 'Continuar para o pagamento' }).click();
    await page.getByRole('radio', { name: /Cartão/ }).check();
    await page.getByLabel('Número do cartão').fill('4000 0000 0000 0002');
    await page.getByLabel('Nome impresso no cartão').fill('FA DO JOHNNY');
    await page.getByLabel('Validade').fill('12/40');
    await page.getByLabel('CVV').fill('123');
    await page.getByRole('button', { name: 'Revisar pedido' }).click();
    await page.getByRole('button', { name: 'Confirmar pedido' }).click();

    await expect(
      page.getByRole('alert').filter({ hasText: 'O cartão final 0002 foi recusado.' }),
    ).toBeVisible();
    await expect(page.getByRole('heading', { level: 1, name: 'Seu pedido' })).toBeVisible();
    const timeline = page.getByRole('list', { name: 'Andamento do pedido' });
    await expect(
      timeline.getByRole('listitem').filter({ hasText: 'Aguardando o pagamento' }),
    ).toHaveAttribute('aria-current', 'step');
  });
});
