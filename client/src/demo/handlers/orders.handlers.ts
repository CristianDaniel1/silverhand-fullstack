import { http, HttpResponse } from 'msw';
import type { OrderStatus } from '@/shared/interfaces/order-status.interface';
import { onlyDigits } from '@/shared/utils/mask.utils';
import { getDb, saveDb } from '../db/demo-db';
import type {
  DemoOrder,
  DemoPaymentMethod,
  DemoShipping,
  DemoUser,
} from '../interfaces/demo-db.interface';
import { chargeCard, type DemoCardInput } from '../rules/card.rules';
import {
  canTransition,
  PAYMENT_STATUS_BY_ORDER_STATUS,
  STOCK_RELEASING_STATUSES,
} from '../rules/order-status.rules';
import { maxInstallmentsFor, priceOrder } from '../rules/pricing.rules';
import { apiPath } from '../utils/api-url.utils';
import { apiError, badRequest, businessRule, notFound } from '../utils/demo-error.utils';
import { lineTotalOf, toCartResponse, toOrderResponse } from '../utils/mappers.utils';
import { nowIso, readJson, readPagination, toPage } from '../utils/request.utils';
import { requireAdmin, requireUser } from '../utils/session.utils';
import { cartOf } from './cart.handlers';

const isPaymentMethod = (value: unknown): value is DemoPaymentMethod =>
  value === 'PIX' || value === 'CARD';

const isCardInput = (value: unknown): value is DemoCardInput =>
  typeof value === 'object' &&
  value !== null &&
  ['number', 'holderName', 'expiry', 'cvv'].every(
    (field) => typeof (value as Record<string, unknown>)[field] === 'string',
  );

const ORDER_STATUSES: OrderStatus[] = [
  'PENDING_PAYMENT',
  'PAID',
  'SHIPPED',
  'DELIVERED',
  'CANCELED',
  'REFUNDED',
];

const isOrderStatus = (value: unknown): value is OrderStatus =>
  ORDER_STATUSES.some((status) => status === value);

const byNewest = (first: DemoOrder, second: DemoOrder) =>
  second.orderedAt.localeCompare(first.orderedAt);

/** An order its owner (or an admin) can see; others get a 404, as on the API. */
const findOrderFor = (user: DemoUser, id: string) => {
  const order = getDb().orders.find((storedOrder) => storedOrder.id === id);
  const canSee = order && (order.userId === user.id || user.role === 'ADMIN_ROLE');
  if (!order || !canSee) throw notFound('ORDER_NOT_FOUND', 'Pedido não encontrado');
  return order;
};

const respond = (order: DemoOrder, status = 200) => {
  saveDb();
  return HttpResponse.json(toOrderResponse(order), { status });
};

const assertInstallments = (total: number, installments: number) => {
  const maxInstallments = maxInstallmentsFor(total);
  if (Number.isInteger(installments) && installments >= 1 && installments <= maxInstallments) {
    return;
  }
  throw badRequest(
    'INVALID_INSTALLMENTS',
    `Parcelamento disponível de 1 a ${maxInstallments}x para este valor`,
  );
};

/** Charges a card for an order: approved pays it, declined keeps it awaiting payment. */
const payWithCard = (order: DemoOrder, card: DemoCardInput, installments: number) => {
  const charge = chargeCard(card);
  order.payment = {
    ...order.payment,
    method: 'CARD',
    installments,
    cardLast4: charge.last4,
    status: charge.isApproved ? 'APPROVED' : 'DECLINED',
    paidAt: charge.isApproved ? nowIso() : null,
  };
  if (charge.isApproved) order.status = 'PAID';
  order.updatedAt = nowIso();
};

/** Moves an order along its life cycle, keeping stock and payment consistent. */
const changeStatus = (order: DemoOrder, status: OrderStatus) => {
  if (!canTransition(order.status, status)) {
    throw businessRule(
      'INVALID_ORDER_TRANSITION',
      `Um pedido com status ${order.status} não pode passar para ${status}`,
    );
  }

  if (STOCK_RELEASING_STATUSES.includes(status)) {
    for (const orderItem of order.items) {
      const instrument = getDb().instruments.find(
        (storedInstrument) => storedInstrument.id === orderItem.instrumentId,
      );
      if (instrument) instrument.stock += orderItem.quantity;
    }
  }

  const paymentStatus = PAYMENT_STATUS_BY_ORDER_STATUS[status];
  if (paymentStatus) {
    order.payment.status = paymentStatus;
    if (paymentStatus === 'APPROVED') order.payment.paidAt = nowIso();
  }
  order.status = status;
  order.updatedAt = nowIso();
};

const readShipping = (user: DemoUser, shipping: unknown): DemoShipping => {
  const fields = typeof shipping === 'object' && shipping !== null ? shipping : {};
  const read = (field: string) => {
    const value = (fields as Record<string, unknown>)[field];
    return typeof value === 'string' && value ? value : undefined;
  };
  return {
    recipientName: read('recipientName') ?? user.name,
    zipCode: onlyDigits(read('zipCode') ?? user.zipCode),
    address: read('address') ?? user.address,
  };
};

export const orderHandlers = [
  http.get(apiPath('/orders/quote'), ({ request }) => {
    const user = requireUser();
    const url = new URL(request.url);
    const paymentMethod = url.searchParams.get('paymentMethod');
    const zipCode = onlyDigits(url.searchParams.get('zipCode') ?? '');
    if (!isPaymentMethod(paymentMethod) || zipCode.length !== 8) {
      throw apiError(422, 'VALIDATION_ERROR', 'Erro ao validar os dados');
    }

    const { subtotal } = toCartResponse(cartOf(user.id), getDb());
    const pricing = priceOrder(subtotal, zipCode, paymentMethod);
    return HttpResponse.json({ ...pricing, maxInstallments: maxInstallmentsFor(pricing.total) });
  }),

  http.post(apiPath('/orders'), async ({ request }) => {
    const user = requireUser();
    const db = getDb();
    const body = await readJson(request);
    if (!isPaymentMethod(body.paymentMethod)) {
      throw apiError(422, 'VALIDATION_ERROR', 'Erro ao validar os dados');
    }
    const isCardPayment = body.paymentMethod === 'CARD';
    if (isCardPayment && !isCardInput(body.card)) {
      throw badRequest('CARD_REQUIRED', 'Informe os dados do cartão para pagar com cartão');
    }

    const cart = cartOf(user.id);
    if (!cart.items.length) throw businessRule('EMPTY_CART', 'O carrinho está vazio');

    const shipping = readShipping(user, body.shipping);
    const { subtotal } = toCartResponse(cart, db);
    const pricing = priceOrder(subtotal, shipping.zipCode, body.paymentMethod);
    const installments = isCardPayment ? Number(body.installments ?? 1) : 1;
    if (isCardPayment) assertInstallments(pricing.total, installments);

    const reserved = cart.items.map((cartItem) => {
      const instrument = db.instruments.find(
        (storedInstrument) => storedInstrument.id === cartItem.instrumentId,
      );
      if (!instrument || instrument.archivedAt !== null || instrument.stock < cartItem.quantity) {
        throw businessRule('OUT_OF_STOCK', `${instrument?.name ?? 'Um item'} acabou de esgotar`);
      }
      return { instrument, quantity: cartItem.quantity };
    });
    for (const { instrument, quantity } of reserved) instrument.stock -= quantity;

    const id = crypto.randomUUID();
    const now = nowIso();
    const order: DemoOrder = {
      id,
      userId: user.id,
      status: 'PENDING_PAYMENT',
      orderedAt: now,
      updatedAt: now,
      ...pricing,
      shipping,
      payment: {
        method: body.paymentMethod,
        status: 'PENDING',
        amount: pricing.total,
        installments,
        pixCode: isCardPayment
          ? null
          : `00020126580014BR.GOV.BCB.PIX0136${id}5204000053039865406${pricing.total.toFixed(2)}5802BR5910SILVERHAND6009SAO PAULO6304DEMO`,
        cardLast4: null,
        paidAt: null,
      },
      items: reserved.map(({ instrument, quantity }, index) => ({
        id: index + 1,
        instrumentId: instrument.id,
        instrumentName: instrument.name,
        instrumentImage: instrument.images[0]?.url ?? null,
        unitPrice: instrument.price,
        quantity,
        lineTotal: lineTotalOf(instrument.price, quantity),
      })),
    };
    if (isCardPayment && isCardInput(body.card)) payWithCard(order, body.card, installments);

    db.orders.push(order);
    cart.items = [];
    return respond(order, 201);
  }),

  http.get(apiPath('/orders/mine'), ({ request }) => {
    const user = requireUser();
    const orders = getDb()
      .orders.filter((order) => order.userId === user.id)
      .sort(byNewest);
    return HttpResponse.json(
      toPage(orders.map(toOrderResponse), readPagination(new URL(request.url))),
    );
  }),

  http.get(apiPath('/orders'), ({ request }) => {
    requireAdmin();
    const url = new URL(request.url);
    const status = url.searchParams.get('status');
    const orders = getDb()
      .orders.filter((order) => !isOrderStatus(status) || order.status === status)
      .sort(byNewest);
    return HttpResponse.json(toPage(orders.map(toOrderResponse), readPagination(url)));
  }),

  http.get(apiPath('/orders/:id'), ({ params }) =>
    HttpResponse.json(toOrderResponse(findOrderFor(requireUser(), String(params.id)))),
  ),

  http.post(apiPath('/orders/:id/payment/pix/confirm'), ({ params }) => {
    const order = findOrderFor(requireUser(), String(params.id));
    const isPendingPix = order.payment.method === 'PIX' && order.payment.status === 'PENDING';
    if (!isPendingPix) {
      throw businessRule('PAYMENT_NOT_PENDING', 'Este pedido não tem um Pix aguardando pagamento');
    }
    changeStatus(order, 'PAID');
    return respond(order);
  }),

  http.post(apiPath('/orders/:id/payment/card'), async ({ request, params }) => {
    const order = findOrderFor(requireUser(), String(params.id));
    const body = await readJson(request);
    if (!isCardInput(body.card)) {
      throw badRequest('CARD_REQUIRED', 'Informe os dados do cartão para pagar com cartão');
    }
    if (order.status !== 'PENDING_PAYMENT') {
      throw businessRule('PAYMENT_NOT_PENDING', 'Este pedido não está aguardando pagamento');
    }
    const installments = Number(body.installments ?? 1);
    assertInstallments(order.total, installments);

    payWithCard(order, body.card, installments);
    return respond(order);
  }),

  http.post(apiPath('/orders/:id/cancel'), ({ params }) => {
    const order = findOrderFor(requireUser(), String(params.id));
    changeStatus(order, 'CANCELED');
    return respond(order);
  }),

  http.patch(apiPath('/orders/:id/status'), async ({ request, params }) => {
    const admin = requireAdmin();
    const order = findOrderFor(admin, String(params.id));
    const { status } = await readJson(request);
    if (!isOrderStatus(status)) throw apiError(422, 'VALIDATION_ERROR', 'Erro ao validar os dados');

    changeStatus(order, status);
    return respond(order);
  }),
];
