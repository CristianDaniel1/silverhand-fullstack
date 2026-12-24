import type { OrderStatus } from '../interfaces/order.interface';
import type { TimelineStepState } from '../interfaces/timeline-step.interface';
import { ORDER_TIMELINE } from '../data/order-timeline.data';

/**
 * State of each timeline step for an order status. A canceled or refunded order keeps
 * the steps it reached before leaving the happy path.
 *
 * @param status - Current status of the order.
 * @param wasPaid - Whether the order was paid (a refund happens after the payment).
 */
export const timelineStates = (status: OrderStatus, wasPaid: boolean): TimelineStepState[] => {
  const statusIndex = ORDER_TIMELINE.findIndex((step) => step.status === status);
  const isOffPath = statusIndex === -1;
  const lastStepOnPath = wasPaid ? 1 : 0;
  const reachedIndex = isOffPath ? lastStepOnPath : statusIndex;

  return ORDER_TIMELINE.map((_, index) => {
    if (index < reachedIndex || (isOffPath && index === reachedIndex)) return 'done';
    if (index === reachedIndex) return 'current';
    return 'upcoming';
  });
};
