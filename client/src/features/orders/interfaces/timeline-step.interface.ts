import type { OrderStatus } from './order.interface';

export interface TimelineStep {
  status: OrderStatus;
  label: string;
  description: string;
}

/** Where a step stands for one order. */
export type TimelineStepState = 'done' | 'current' | 'upcoming';
