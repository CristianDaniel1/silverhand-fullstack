import type { OrderEntity } from '../../../domain/orders/entities/order.entity.ts';
import type { OrderRepository } from '../../../domain/orders/repositories/order.repository.ts';
import type { PaymentUpdate } from '../../../domain/payments/interfaces/payment-update.interface.ts';
import { CustomError } from '../../../domain/shared/errors/custom.error.ts';
import type { Clock } from '../../ports/clock.port.ts';
import type { CardDetails } from '../../ports/interfaces/card-details.interface.ts';
import type { PaymentGateway } from '../../ports/payment-gateway.port.ts';
import type { UnitOfWork } from '../../ports/unit-of-work.port.ts';

/** Starts payments of an order through the payment gateway and records their result. */
export class OrderPaymentService {
  constructor(
    private readonly paymentGateway: PaymentGateway,
    private readonly unitOfWork: UnitOfWork,
    private readonly clock: Clock,
  ) {}

  /**
   * Creates the Pix code; the order stays awaiting payment until it is confirmed.
   *
   * @param orderRepository - Bound to the transaction that places the order, so a gateway
   * failure undoes the whole order.
   */
  async startPixCharge(order: OrderEntity, orderRepository: OrderRepository): Promise<OrderEntity> {
    const charge = await this.paymentGateway.createPixCharge(order.id, order.total);

    return orderRepository.updatePayment(order.id, {
      status: 'PENDING',
      providerRef: charge.providerRef,
      pixCode: charge.pixCode,
    });
  }

  /**
   * Charges a card: approved pays the order, declined keeps it awaiting payment. The order may
   * be paid or canceled while the gateway answers; the charge is then refunded.
   */
  async chargeCard(
    order: OrderEntity,
    card: CardDetails,
    installments: number,
  ): Promise<OrderEntity> {
    const charge = await this.paymentGateway.chargeCard({
      orderId: order.id,
      amount: order.total,
      installments,
      card,
    });
    const chargeData = {
      providerRef: charge.providerRef,
      cardLast4: charge.last4,
      installments,
    };

    if (!charge.isApproved) {
      return this.recordDecline(order.id, { ...chargeData, status: 'DECLINED' });
    }

    try {
      return await this.recordApproval(order.id, {
        ...chargeData,
        status: 'APPROVED',
        paidAt: this.clock.now(),
      });
    } catch (error) {
      await this.paymentGateway.refund(charge.providerRef);
      throw error;
    }
  }

  /** Marks the payment as declined, so the customer can try again. */
  recordDecline(
    orderId: string,
    update: PaymentUpdate = { status: 'DECLINED' },
  ): Promise<OrderEntity> {
    return this.unitOfWork.run(async ({ orderRepository }) => {
      await OrderPaymentService.lockAwaitingPayment(orderId, orderRepository);
      return orderRepository.updatePayment(orderId, update);
    });
  }

  private recordApproval(orderId: string, update: PaymentUpdate): Promise<OrderEntity> {
    return this.unitOfWork.run(async ({ orderRepository }) => {
      await OrderPaymentService.lockAwaitingPayment(orderId, orderRepository);
      await orderRepository.updatePayment(orderId, update);
      return orderRepository.updateStatus(orderId, 'PAID');
    });
  }

  private static async lockAwaitingPayment(orderId: string, orderRepository: OrderRepository) {
    const order = await orderRepository.findByIdForUpdate(orderId);
    if (order?.isAwaitingPayment) return;

    throw CustomError.businessRule(
      'PAYMENT_NOT_PENDING',
      'Este pedido não está mais aguardando pagamento',
    );
  }
}
