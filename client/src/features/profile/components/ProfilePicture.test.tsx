import { screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { http, HttpResponse } from 'msw';
import { describe, expect, test } from 'vitest';
import { Toaster } from '@/shared/components/ui/Toaster';
import { MAX_IMAGE_BYTES } from '@/shared/constants/image.constants';
import { buildUser } from '@/shared/testing/fixtures';
import { API_URL, server } from '@/shared/testing/msw/server';
import { renderWithProviders } from '@/shared/testing/render';
import { ProfilePicture } from './ProfilePicture';

const user = buildUser();

const renderPicture = () => {
  const uploads: string[] = [];
  server.use(
    http.put(`${API_URL}/users/:id/profile-picture`, ({ params }) => {
      uploads.push(String(params.id));
      return HttpResponse.json(user);
    }),
  );
  renderWithProviders(
    <>
      <Toaster />
      <ProfilePicture user={user} />
    </>,
  );
  return { uploads, input: screen.getByLabelText(/Trocar foto de perfil/) };
};

describe('ProfilePicture', () => {
  test('refuses a photo over the limit without sending it', async () => {
    const { uploads, input } = renderPicture();

    const hugePhoto = new File([new Uint8Array(MAX_IMAGE_BYTES + 1)], 'foto.png', {
      type: 'image/png',
    });
    await userEvent.upload(input, hugePhoto);

    expect(await screen.findByText(/A imagem passa de 2 MB/)).toBeInTheDocument();
    expect(uploads).toEqual([]);
  });

  test('sends a valid photo', async () => {
    const { uploads, input } = renderPicture();

    await userEvent.upload(input, new File(['foto'], 'foto.png', { type: 'image/png' }));

    await waitFor(() => expect(uploads).toEqual([user.id]));
  });
});
