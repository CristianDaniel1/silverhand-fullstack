import type { OrderStatus } from './order.interface';

export interface TimelineStep {
  status: OrderStatus;
  label: string;
  description: string;
  /** The same step told as a tour date ("Na estrada"); flavor next to the plain label. */
  tourStage: string;
}

/** Where a step stands for one order. */
export type TimelineStepState = 'done' | 'current' | 'upcoming';
