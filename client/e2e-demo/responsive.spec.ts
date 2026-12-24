import { expect, test, type Page } from '@playwright/test';
import { LAYOUT_ORDER_ID, prepareLayoutData, type TextLength } from './fixtures/layout-data';

const VIEWPORT_WIDTHS = [320, 390, 640, 768, 1024, 1280];
const TEXT_LENGTHS: TextLength[] = ['normal', 'long'];

/** Fails when the page, or an open dialog, scrolls sideways. */
const expectNoSidewaysScroll = async (page: Page, screen: string) => {
  const overflows = await page.evaluate(() =>
    [document.documentElement, ...document.querySelectorAll('dialog[open], dialog[open] *')]
      .filter((element) => {
        const isScroller =
          element === document.documentElement || getComputedStyle(element).overflowX === 'auto';
        return isScroller && element.scrollWidth > element.clientWidth;
      })
      .map((element) => `${element.tagName} +${element.scrollWidth - element.clientWidth}px`),
  );
  expect.soft(overflows, `${screen} is wider than the screen`).toEqual([]);
};

/** Asks for the heading, so an error page or a redirect does not pass for the screen. */
const checkPage = async (page: Page, path: string, heading: string | RegExp) => {
  await page.goto(path);
  await expect(page.getByRole('heading', { level: 1, name: heading })).toBeVisible();
  await expect(page.locator('main .animate-pulse')).toHaveCount(0);
  await expectNoSidewaysScroll(page, path);
};

for (const textLength of TEXT_LENGTHS) {
  for (const width of VIEWPORT_WIDTHS) {
    test.describe(`${width}px, ${textLength} texts`, () => {
      test.use({ viewport: { width, height: 800 }, contextOptions: { reducedMotion: 'reduce' } });

      test('the store fits the screen', async ({ page }) => {
        const instrument = await prepareLayoutData(page, textLength);

        await checkPage(page, '/', /Silver/);
        await page.getByRole('button', { name: /^Abrir carrinho/ }).click();
        await expect(page.getByRole('link', { name: 'Finalizar compra' })).toBeVisible();
        await expectNoSidewaysScroll(page, 'cart drawer');

        await checkPage(page, '/instrumentos', 'Todos os instrumentos');
        await checkPage(
          page,
          `/instrumentos?q=${'stratocaster'.repeat(8)}`,
          'Todos os instrumentos',
        );
        await checkPage(page, `/instrumentos/${instrument.slug}`, instrument.name);
        await checkPage(page, '/perfil', /^Olá/);
        await checkPage(page, '/perfil?aba=avaliacoes', /^Olá/);
        await checkPage(page, `/pedidos/${LAYOUT_ORDER_ID}`, 'Seu pedido');
        await checkPage(page, '/esqueci-minha-senha', 'Esqueceu a senha?');
        await checkPage(page, '/pagina-que-nao-existe', 'Página não encontrada');

        await checkPage(page, '/checkout', 'Finalizar compra');
        await page.getByRole('button', { name: 'Continuar para o pagamento' }).click();
        await page.getByRole('radio', { name: /Cartão/ }).check();
        await expectNoSidewaysScroll(page, 'checkout payment');
        await page.getByRole('radio', { name: /Pix/ }).check();
        await page.getByRole('button', { name: 'Revisar pedido' }).click();
        await expect(page.getByRole('heading', { name: 'Confere tudo?' })).toBeVisible();
        await expectNoSidewaysScroll(page, 'checkout review');
      });

      test('the admin panel fits the screen', async ({ page }) => {
        const instrument = await prepareLayoutData(page, textLength);

        await checkPage(page, '/admin', 'Visão geral');
        await checkPage(page, '/admin/pedidos', 'Pedidos');
        await checkPage(page, `/admin/pedidos/${LAYOUT_ORDER_ID}`, /^Pedido #/);
        await checkPage(page, '/admin/usuarios', 'Usuários');
        await checkPage(page, `/admin/instrumentos/${instrument.id}`, instrument.name);
        await checkPage(page, '/admin/instrumentos', 'Instrumentos');
        await page.getByRole('button', { name: 'Arquivar' }).first().click();
        await expect(page.getByRole('dialog')).toBeVisible();
        await expectNoSidewaysScroll(page, 'archive dialog');
      });
    });
  }
}
