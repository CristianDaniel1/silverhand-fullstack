import { expect, test } from '@playwright/test';

test.describe('tone finder', () => {
  test('a visitor answers the quiz and lands on a filtered catalog', async ({ page }) => {
    await test.step('start from the home page', async () => {
      await page.goto('/');
      await page.getByRole('link', { name: 'Qual é o seu som?' }).last().click();
      await expect(page).toHaveURL('/qual-e-o-seu-som');
    });

    await test.step('answer the four questions', async () => {
      const answers = ['Guitarra', 'Rock clássico', 'Já toco faz tempo', 'R$ 6.000 a R$ 12.000'];

      for (const [index, answer] of answers.entries()) {
        await page
          .getByRole('radio', { name: new RegExp(answer.replace(/[$.]/g, '\\$&')) })
          .check();
        const isLast = index === answers.length - 1;
        await page.getByRole('button', { name: isLast ? 'Ver o meu som' : 'Próxima →' }).click();
      }

      await expect(page.getByRole('heading', { name: 'Achamos o seu som' })).toBeVisible();
    });

    await test.step('see the guitars in that price range', async () => {
      await page.getByRole('link', { name: 'Ver instrumentos para mim' }).click();

      await expect(page).toHaveURL(
        '/instrumentos?categoria=guitarra&precoMin=6000&precoMax=12000&ordem=newest',
      );
      await expect(page.getByRole('heading', { level: 1, name: 'Guitarras' })).toBeVisible();
      await expect(
        page.getByRole('button', { name: /^Adicionar .+ ao carrinho$/ }).first(),
      ).toBeVisible();
    });
  });
});
