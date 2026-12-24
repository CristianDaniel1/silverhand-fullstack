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

const checkPage = async (page: Page, path: string) => {
  await page.goto(path);
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  await expect(page.locator('main .animate-pulse')).toHaveCount(0);
  await expectNoSidewaysScroll(page, path);
};

for (const textLength of TEXT_LENGTHS) {
  for (const width of VIEWPORT_WIDTHS) {
    test.describe(`${width}px, ${textLength} texts`, () => {
      test.use({ viewport: { width, height: 800 }, contextOptions: { reducedMotion: 'reduce' } });

      test('the store fits the screen', async ({ page }) => {
        const slug = await prepareLayoutData(page, textLength);

        await checkPage(page, '/');
        await page.getByRole('button', { name: /^Abrir carrinho/ }).click();
        await expect(page.getByRole('link', { name: 'Finalizar compra' })).toBeVisible();
        await expectNoSidewaysScroll(page, 'cart drawer');

        await checkPage(page, '/instrumentos');
        await checkPage(page, `/instrumentos?q=${'stratocaster'.repeat(8)}`);
        await checkPage(page, `/instrumentos/${slug}`);
        await checkPage(page, '/perfil');
        await checkPage(page, '/perfil?aba=avaliacoes');
        await checkPage(page, `/pedidos/${LAYOUT_ORDER_ID}`);
        await checkPage(page, '/esqueci-minha-senha');
        await checkPage(page, '/pagina-que-nao-existe');

        await checkPage(page, '/checkout');
        await page.getByRole('button', { name: 'Continuar para o pagamento' }).click();
        await page.getByRole('radio', { name: /Cartão/ }).check();
        await expectNoSidewaysScroll(page, 'checkout payment');
        await page.getByRole('radio', { name: /Pix/ }).check();
        await page.getByRole('button', { name: 'Revisar pedido' }).click();
        await expect(page.getByRole('heading', { name: 'Confere tudo?' })).toBeVisible();
        await expectNoSidewaysScroll(page, 'checkout review');
      });

      test('the admin panel fits the screen', async ({ page }) => {
        await prepareLayoutData(page, textLength);

        await checkPage(page, '/admin');
        await checkPage(page, '/admin/pedidos');
        await checkPage(page, `/admin/pedidos/${LAYOUT_ORDER_ID}`);
        await checkPage(page, '/admin/usuarios');
        await checkPage(page, '/admin/instrumentos/1');
        await checkPage(page, '/admin/instrumentos');
        await page.getByRole('button', { name: 'Arquivar' }).first().click();
        await expect(page.getByRole('dialog')).toBeVisible();
        await expectNoSidewaysScroll(page, 'archive dialog');
      });
    });
  }
}
