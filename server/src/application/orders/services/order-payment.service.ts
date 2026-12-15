import type { OrderEntity } from '../../../domain/orders/entities/order.entity.ts';
import type { OrderRepository } from '../../../domain/orders/repositories/order.repository.ts';
import type { Clock } from '../../ports/clock.port.ts';
import type { CardDetails } from '../../ports/interfaces/card-details.interface.ts';
import type { PaymentGateway } from '../../ports/payment-gateway.port.ts';
import type { UnitOfWork } from '../../ports/unit-of-work.port.ts';

/** Starts payments of an order through the payment gateway and records their result. */
export class OrderPaymentService {
  constructor(
    private readonly paymentGateway: PaymentGateway,
    private readonly orderRepository: OrderRepository,
    private readonly unitOfWork: UnitOfWork,
    private readonly clock: Clock,
  ) {}

  /** Creates the Pix code; the order stays awaiting payment until it is confirmed. */
  async startPixCharge(order: OrderEntity): Promise<OrderEntity> {
    const charge = await this.paymentGateway.createPixCharge(order.id, order.total);

    return this.orderRepository.updatePayment(order.id, {
      status: 'PENDING',
      providerRef: charge.providerRef,
      pixCode: charge.pixCode,
    });
  }

  /** Charges a card: approved pays the order, declined keeps it awaiting payment. */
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

    if (!charge.isApproved) {
      return this.orderRepository.updatePayment(order.id, {
        status: 'DECLINED',
        providerRef: charge.providerRef,
        cardLast4: charge.last4,
        installments,
      });
    }

    return this.unitOfWork.run(async ({ orderRepository }) => {
      await orderRepository.updatePayment(order.id, {
        status: 'APPROVED',
        providerRef: charge.providerRef,
        cardLast4: charge.last4,
        installments,
        paidAt: this.clock.now(),
      });
      return orderRepository.updateStatus(order.id, 'PAID');
    });
  }
}
