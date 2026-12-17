import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, test } from 'vitest';
import { findAxeViolations } from '@/shared/testing/axe';
import { renderWithProviders } from '@/shared/testing/render';
import { ToneFinder } from './ToneFinder';

const answer = async (option: string, nextButton = 'Próxima →') => {
  await userEvent.click(screen.getByRole('radio', { name: new RegExp(option) }));
  await userEvent.click(screen.getByRole('button', { name: nextButton }));
};

describe('ToneFinder', () => {
  test('asks one question at a time and ends in a filtered catalog link', async () => {
    const { container } = renderWithProviders(<ToneFinder />);

    expect(screen.getByRole('button', { name: 'Próxima →' })).toBeDisabled();
    expect(await findAxeViolations(container)).toEqual([]);

    await answer('Contrabaixo');
    expect(screen.getByRole('heading', { name: 'Qual é o seu som?' })).toHaveFocus();
    await answer('Hard rock e metal');
    await answer('Vivo no palco');
    await answer('Acima de R\\$ 12.000', 'Ver o meu som');

    expect(screen.getByRole('heading', { name: 'Achamos o seu som' })).toHaveFocus();
    expect(screen.getByRole('link', { name: 'Ver instrumentos para mim' })).toHaveAttribute(
      'href',
      '/instrumentos?categoria=contrabaixo&cordas=5&precoMin=12000&ordem=price_desc',
    );
    expect(screen.getByText(/Volume no talo/)).toBeInTheDocument();
  });

  test('goes back keeping the answer and starts over', async () => {
    renderWithProviders(<ToneFinder />);

    await answer('Violão');
    await userEvent.click(screen.getByRole('button', { name: '← Voltar' }));
    expect(screen.getByRole('radio', { name: /Violão/ })).toBeChecked();

    await answer('Violão');
    await answer('Acústico');
    await answer('Começando');
    await answer('Até R\\$ 2.000', 'Ver o meu som');
    await userEvent.click(screen.getByRole('button', { name: 'Refazer' }));

    expect(screen.getByText('Pergunta 1 de 4')).toBeInTheDocument();
    expect(screen.getByRole('radio', { name: /Violão/ })).not.toBeChecked();
  });
});
