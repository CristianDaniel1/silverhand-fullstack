import { expect, type Page } from '@playwright/test';

/** Same key as DEMO_STORAGE_KEY of the store. */
const DEMO_STORAGE_KEY = 'silverhand:demo-db';

/** "normal" keeps the seed texts; "long" uses the longest texts the forms accept, without spaces. */
export type TextLength = 'normal' | 'long';

/** Order of the demo account created by `prepareLayoutData`, waiting for a Pix payment. */
export const LAYOUT_ORDER_ID = 'aaaaaaaa-0000-4000-8000-000000000001';

interface StoredInstrument {
  id: number;
  slug: string;
  name: string;
  brand: string;
  price: number;
  description: string | null;
  legend: string | null;
  specs: Record<string, string> | null;
  images: { url: string }[];
}

interface StoredUser {
  id: string;
  name: string;
  email: string;
  zipCode: string;
  address: string;
}

interface StoredDemo {
  users: StoredUser[];
  instruments: StoredInstrument[];
  carts: object[];
  orders: object[];
  reviews: { instrumentId: number; comment: string | null }[];
}

/** What the tests need to open the first instrument of the demo. */
type LayoutInstrument = Pick<StoredInstrument, 'id' | 'slug' | 'name'>;

interface LayoutDataOptions {
  storageKey: string;
  orderId: string;
  textLength: TextLength;
}

/** Runs in the browser: fills the saved demo with a cart, an order and a review to lay out. */
const fillDemo = ({ storageKey, orderId, textLength }: LayoutDataOptions): LayoutInstrument => {
  const demo = JSON.parse(localStorage.getItem(storageKey) ?? '{}') as StoredDemo;
  const [account] = demo.users;
  const [instrument] = demo.instruments;
  if (!account || !instrument) throw new Error('The demo seed is empty');

  const longText = (length: number) => 'Strat0casterCustom'.repeat(60).slice(0, length);

  if (textLength === 'long') {
    account.name = longText(100);
    account.email = `${longText(60)}@silverhand.dev`;
    account.address = longText(255);
    demo.instruments.forEach((storedInstrument, index) => {
      storedInstrument.name = `${longText(97)}${index}`;
      storedInstrument.brand = longText(60);
      storedInstrument.description = longText(600);
      storedInstrument.legend = longText(500);
      storedInstrument.specs = { [longText(40)]: longText(120) };
    });
    demo.reviews.forEach((review) => {
      review.comment = longText(1000);
    });
  }

  const now = new Date().toISOString();
  const boughtInstruments = demo.instruments.slice(0, 5);

  demo.carts = [
    {
      id: 9000,
      userId: account.id,
      items: boughtInstruments
        .slice(0, 3)
        .map(({ id }, index) => ({ id: 9001 + index, instrumentId: id, quantity: 4 })),
    },
  ];
  demo.orders.push({
    id: orderId,
    userId: account.id,
    status: 'PENDING_PAYMENT',
    orderedAt: now,
    updatedAt: now,
    subtotal: 98765.4,
    shippingCost: 0,
    discount: 9876.54,
    total: 88888.86,
    shipping: { recipientName: account.name, zipCode: account.zipCode, address: account.address },
    payment: {
      method: 'PIX',
      status: 'PENDING',
      amount: 88888.86,
      installments: 1,
      pixCode: 'DEMO-PIX-COPIA-E-COLA',
      cardLast4: null,
      paidAt: null,
    },
    items: boughtInstruments.map((boughtInstrument, index) => ({
      id: index + 1,
      instrumentId: boughtInstrument.id,
      instrumentName: boughtInstrument.name,
      instrumentImage: boughtInstrument.images[0]?.url ?? null,
      unitPrice: boughtInstrument.price,
      quantity: 10,
      lineTotal: boughtInstrument.price * 10,
    })),
  });
  demo.reviews.push({
    id: 9500,
    instrumentId: instrument.id,
    userId: account.id,
    rating: 4,
    comment: textLength === 'long' ? longText(1000) : 'Braço confortável.',
    createdAt: now,
    updatedAt: now,
  } as StoredDemo['reviews'][number]);

  localStorage.setItem(storageKey, JSON.stringify(demo));
  return { id: instrument.id, slug: instrument.slug, name: instrument.name };
};

/**
 * Leaves the demo with a cart, an order and a review of the signed-in account.
 *
 * @returns The first instrument, whose page shows every section.
 */
export const prepareLayoutData = async (
  page: Page,
  textLength: TextLength,
): Promise<LayoutInstrument> => {
  await page.goto('/');
  await expect(page.getByRole('button', { name: /^(Fã|Minha conta)$/ })).toBeAttached();
  await expect(page.getByRole('button', { name: /^Adicionar / }).first()).toBeVisible();
  // The demo is first saved when the store asks for the cart, maybe after the page is up.
  await page.waitForFunction((key) => localStorage.getItem(key) !== null, DEMO_STORAGE_KEY);

  const instrument = await page.evaluate(fillDemo, {
    storageKey: DEMO_STORAGE_KEY,
    orderId: LAYOUT_ORDER_ID,
    textLength,
  });
  await page.reload();
  await expect(page.getByRole('button', { name: 'Abrir carrinho, 12 itens' })).toBeVisible();
  return instrument;
};
