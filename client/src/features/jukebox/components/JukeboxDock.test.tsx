import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, test } from 'vitest';
import { findAxeViolations } from '@/shared/testing/axe';
import { JUKEBOX_STORAGE_KEY } from '../constants/jukebox.constants';
import { PLAYLIST } from '../data/playlist.data';
import { useJukeboxStore } from '../store/jukebox.store';
import { JukeboxButton } from './JukeboxButton';
import { JukeboxDock } from './JukeboxDock';

const renderJukebox = () =>
  render(
    <>
      <JukeboxButton />
      <JukeboxDock />
    </>,
  );

const [firstTrack, secondTrack] = PLAYLIST;

describe('Jukebox', () => {
  beforeEach(() => {
    localStorage.clear();
    useJukeboxStore.setState({ isOpen: false, isPlaying: false, trackIndex: 0 });
  });

  test('loads nothing from YouTube until someone presses play', async () => {
    const { container } = renderJukebox();

    await userEvent.click(screen.getByRole('button', { name: 'Abrir a jukebox' }));
    const panel = screen.getByRole('region', { name: /Jukebox/ });
    expect(within(panel).getByRole('heading', { name: /Jukebox/ })).toHaveFocus();
    expect(container.querySelector('iframe')).toBeNull();
    expect(await findAxeViolations(container)).toEqual([]);

    await userEvent.click(
      within(panel).getByRole('button', {
        name: `Tocar ${firstTrack?.title}, de ${firstTrack?.artist}`,
      }),
    );

    const player = within(panel).getByTitle(new RegExp(firstTrack?.title ?? ''));
    expect(player).toHaveAttribute('src', expect.stringContaining('youtube-nocookie.com/embed/'));
    expect(
      screen.getByText(`Tocando agora: ${firstTrack?.title}, ${firstTrack?.artist}`),
    ).toBeInTheDocument();
  });

  test('changes tracks, remembers the last one and keeps playing when closed', async () => {
    renderJukebox();
    await userEvent.click(screen.getByRole('button', { name: 'Abrir a jukebox' }));

    await userEvent.click(screen.getByRole('button', { name: 'Próxima faixa' }));
    expect(
      screen.getByRole('button', { name: new RegExp(secondTrack?.title ?? ''), current: true }),
    ).toBeInTheDocument();
    expect(localStorage.getItem(JUKEBOX_STORAGE_KEY)).toContain('"trackIndex":1');

    await userEvent.click(screen.getByRole('button', { name: /^Tocar / }));
    await userEvent.keyboard('{Escape}');

    expect(screen.getByRole('button', { name: 'Abrir a jukebox' })).toHaveFocus();
    expect(
      screen.getByRole('button', { name: new RegExp(`Tocando:\\s*${secondTrack?.title}`) }),
    ).toBeInTheDocument();
    await userEvent.click(screen.getByRole('button', { name: 'Parar a música' }));
    expect(document.querySelector('iframe')).toBeNull();
  });
});
