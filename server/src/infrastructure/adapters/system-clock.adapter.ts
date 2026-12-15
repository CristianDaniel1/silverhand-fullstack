import type { Clock } from '../../application/ports/clock.port.ts';

export class SystemClockAdapter implements Clock {
  now(): Date {
    return new Date();
  }
}
