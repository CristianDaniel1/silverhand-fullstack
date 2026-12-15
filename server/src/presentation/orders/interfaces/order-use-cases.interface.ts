import type {
  CancelOrderUseCase,
  ConfirmPixPaymentUseCase,
  CreateOrderUseCase,
  GetOrdersOfUserUseCase,
  GetOrdersUseCase,
  GetOrderUseCase,
  PayOrderWithCardUseCase,
  QuoteOrderUseCase,
  UpdateOrderStatusUseCase,
} from '../../../application/orders/use-cases/index.ts';

export interface OrderUseCases {
  quoteOrder: QuoteOrderUseCase;
  createOrder: CreateOrderUseCase;
  getOrdersOfUser: GetOrdersOfUserUseCase;
  getOrders: GetOrdersUseCase;
  getOrder: GetOrderUseCase;
  confirmPixPayment: ConfirmPixPaymentUseCase;
  payOrderWithCard: PayOrderWithCardUseCase;
  cancelOrder: CancelOrderUseCase;
  updateOrderStatus: UpdateOrderStatusUseCase;
}
