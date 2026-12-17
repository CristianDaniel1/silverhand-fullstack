import { cn } from '@/shared/lib/cn';
import type { Order } from '../../interfaces/order.interface';
import { ORDER_TIMELINE } from '../../data/order-timeline.data';
import { ORDER_STATUS_LABELS } from '../../data/order-status.data';
import { timelineStates } from '../../utils/order-timeline.utils';

interface OrderStatusTimelineProps {
  order: Pick<Order, 'status' | 'payment'>;
}

/** Where the order is: each step in text, with the current one marked. */
export const OrderStatusTimeline = ({ order }: OrderStatusTimelineProps) => {
  const wasPaid = Boolean(order.payment?.paidAt);
  const states = timelineStates(order.status, wasPaid);
  const isOffPath = order.status === 'CANCELED' || order.status === 'REFUNDED';

  return (
    <div className="flex flex-col gap-4">
      <ol aria-label="Andamento do pedido" className="grid gap-4 sm:grid-cols-4">
        {ORDER_TIMELINE.map((step, index) => {
          const state = states[index] ?? 'upcoming';

          return (
            <li
              key={step.status}
              aria-current={state === 'current' ? 'step' : undefined}
              className={cn(
                'flex gap-3 border-t-4 pt-3 sm:flex-col sm:gap-1',
                state === 'done' && 'border-ink',
                state === 'current' && 'border-ember-deep',
                state === 'upcoming' && 'border-line',
              )}
            >
              <span
                className={cn('font-semibold', state === 'upcoming' ? 'text-smoke' : 'text-ink')}
              >
                {step.label}
                {state === 'done' && <span className="sr-only"> (concluído)</span>}
              </span>
              <span className="font-mono text-xs tracking-wide text-smoke uppercase">
                {step.tourStage}
              </span>
              <span className="text-sm text-smoke">{step.description}</span>
            </li>
          );
        })}
      </ol>
      {isOffPath && (
        <p role="status" className="font-semibold text-danger">
          {ORDER_STATUS_LABELS[order.status]}
        </p>
      )}
    </div>
  );
};
