import { screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { http, HttpResponse } from 'msw';
import { describe, expect, test } from 'vitest';
import { buildUser } from '@/shared/testing/fixtures';
import { LocationDisplay } from '@/shared/testing/LocationDisplay';
import { API_URL, server } from '@/shared/testing/msw/server';
import { viaCepDown, viaCepFound } from '@/shared/testing/msw/via-cep.handlers';
import { renderWithProviders } from '@/shared/testing/render';
import { buildOrder, buildQuote } from '../../testing/order.fixtures';
import { CheckoutFlow } from './CheckoutFlow';

const renderCheckout = () =>
  renderWithProviders(
    <>
      <CheckoutFlow
        user={buildUser()}
        cartSignature="3:1"
        items={<p>Guitarra Fender Stratocaster</p>}
        onOrderPlaced={() => undefined}
      />
      <LocationDisplay />
    </>,
    { route: '/checkout' },
  );

const answerQuotes = () =>
  server.use(
    http.get(`${API_URL}/orders/quote`, ({ request }) => {
      const isPix = new URL(request.url).searchParams.get('paymentMethod') === 'PIX';
      return HttpResponse.json(buildQuote(isPix ? {} : { discount: 0, total: 1059.9 }));
    }),
  );

describe('CheckoutFlow', () => {
  test('fills the address from the CEP and keeps the step in the URL', async () => {
    answerQuotes();
    server.use(viaCepFound);
    renderCheckout();

    const zipCode = screen.getByLabelText('CEP');
    await userEvent.clear(zipCode);
    await userEvent.type(zipCode, '01310100');

    expect(zipCode).toHaveValue('01310-100');
    await waitFor(() =>
      expect(screen.getByLabelText('Endereço completo')).toHaveValue(
        'Avenida Paulista, Bela Vista, São Paulo - SP',
      ),
    );

    await userEvent.click(screen.getByRole('button', { name: 'Continuar para o pagamento' }));
    await waitFor(() =>
      expect(screen.getByTestId('location')).toHaveTextContent('/checkout?passo=pagamento'),
    );
    const stepper = screen.getByRole('navigation', { name: 'Etapas do checkout' });
    expect(within(stepper).getByText('Pagamento').closest('[aria-current]')).toHaveAttribute(
      'aria-current',
      'step',
    );
  });

  test('lets the address be typed by hand when ViaCEP is down', async () => {
    answerQuotes();
    server.use(viaCepDown);
    renderCheckout();

    const zipCode = screen.getByLabelText('CEP');
    await userEvent.clear(zipCode);
    await userEvent.type(zipCode, '01310100');

    expect(await screen.findByText(/Preencha o endereço manualmente/)).toBeInTheDocument();
    expect(screen.getByLabelText('Endereço completo')).toHaveValue('Av. Paulista, 1000');
  });

  test('pays with a card: validates it, reviews and sends the order', async () => {
    let sentOrder: unknown;
    answerQuotes();
    server.use(
      http.post(`${API_URL}/orders`, async ({ request }) => {
        sentOrder = await request.json();
        return HttpResponse.json(buildOrder({ payment: null }), { status: 201 });
      }),
    );
    renderCheckout();

    await userEvent.click(screen.getByRole('button', { name: 'Continuar para o pagamento' }));
    await userEvent.click(await screen.findByRole('radio', { name: /Cartão de crédito/ }));
    await userEvent.click(screen.getByRole('button', { name: 'Revisar pedido' }));
    expect(await screen.findByText('Número do cartão incompleto')).toBeInTheDocument();

    await userEvent.type(screen.getByLabelText('Número do cartão'), '4242424242424242');
    await userEvent.type(screen.getByLabelText('Nome impresso no cartão'), 'CRISTIAN DANIEL');
    await userEvent.type(screen.getByLabelText('Validade'), '1240');
    await userEvent.type(screen.getByLabelText('CVV'), '123');
    await userEvent.selectOptions(screen.getByLabelText('Parcelas'), '3');
    await userEvent.click(screen.getByRole('button', { name: 'Revisar pedido' }));

    expect(await screen.findByText(/Cartão de crédito final 4242, 3x/)).toBeInTheDocument();
    await userEvent.click(screen.getByRole('button', { name: 'Confirmar pedido' }));

    await waitFor(() =>
      expect(sentOrder).toEqual({
        shipping: {
          recipientName: 'cristian daniel',
          zipCode: '01311000',
          address: 'Av. Paulista, 1000',
        },
        paymentMethod: 'CARD',
        card: {
          number: '4242 4242 4242 4242',
          holderName: 'CRISTIAN DANIEL',
          expiry: '12/40',
          cvv: '123',
        },
        installments: 3,
      }),
    );
    await waitFor(() =>
      expect(screen.getByTestId('location')).toHaveTextContent(`/pedidos/${buildOrder().id}`),
    );
  });
});
