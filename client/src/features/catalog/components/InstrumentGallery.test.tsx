import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, test } from 'vitest';
import { InstrumentGallery } from './InstrumentGallery';

const IMAGES = [
  { id: 1, url: 'https://images.test/front.png', alt: 'Frente' },
  { id: 2, url: 'https://images.test/back.png', alt: 'Costas' },
  { id: 3, url: 'https://images.test/head.png', alt: null },
];

describe('InstrumentGallery', () => {
  test('moves between photos with the arrow keys and keeps one thumbnail tabbable', async () => {
    render(<InstrumentGallery name="Stratocaster" images={IMAGES} coverImage={null} />);

    const firstThumbnail = screen.getByRole('button', { name: 'Ver foto 1 de 3' });
    firstThumbnail.focus();
    await userEvent.keyboard('{ArrowRight}');

    const secondThumbnail = screen.getByRole('button', { name: 'Ver foto 2 de 3' });
    expect(secondThumbnail).toHaveFocus();
    expect(secondThumbnail).toHaveAttribute('aria-pressed', 'true');
    expect(firstThumbnail).toHaveAttribute('tabindex', '-1');
    expect(screen.getByRole('img', { name: 'Costas' })).toBeInTheDocument();

    await userEvent.keyboard('{ArrowLeft}{ArrowLeft}');
    expect(screen.getByRole('button', { name: 'Ver foto 3 de 3' })).toHaveFocus();
    expect(screen.getByRole('img', { name: 'Stratocaster, foto 3' })).toBeInTheDocument();
  });

  test('frames close-ups of a single photo so there is more than one view', async () => {
    render(
      <InstrumentGallery name="Violão" images={[]} coverImage="https://images.test/cover.png" />,
    );

    await userEvent.click(screen.getByRole('button', { name: 'Ver foto 2 de 3' }));

    expect(screen.getByRole('img', { name: 'Violão, detalhe do corpo' })).toHaveAttribute(
      'src',
      'https://images.test/cover.png',
    );
  });

  test('opens the whole photo in a dialog', async () => {
    render(<InstrumentGallery name="Stratocaster" images={IMAGES} coverImage={null} />);

    await userEvent.click(screen.getByRole('button', { name: 'Ampliar foto' }));

    expect(screen.getByRole('dialog', { name: 'Stratocaster' })).toHaveAttribute('open');
  });

  test('shows a placeholder instead of an empty image when there is no photo yet', () => {
    render(<InstrumentGallery name="Guitarra nova" images={[]} coverImage={null} />);

    expect(screen.getByText('Foto em breve')).toBeInTheDocument();
    expect(screen.queryByRole('img')).not.toBeInTheDocument();
  });
});
