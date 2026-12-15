import { describe, expect, test } from 'vitest';
import { OrderEntity } from '../../src/domain/orders/entities/order.entity.ts';

describe('OrderEntity status', () => {
  test('follows the life cycle', () => {
    expect(OrderEntity.canTransition('PENDING_PAYMENT', 'PAID')).toBe(true);
    expect(OrderEntity.canTransition('PAID', 'SHIPPED')).toBe(true);
    expect(OrderEntity.canTransition('SHIPPED', 'DELIVERED')).toBe(true);
    expect(OrderEntity.canTransition('PAID', 'REFUNDED')).toBe(true);
  });

  test('refuses skipping or going back', () => {
    expect(OrderEntity.canTransition('PENDING_PAYMENT', 'SHIPPED')).toBe(false);
    expect(OrderEntity.canTransition('DELIVERED', 'PAID')).toBe(false);
    expect(OrderEntity.canTransition('PAID', 'CANCELED')).toBe(false);
  });

  test('releases stock only when canceled or refunded', () => {
    expect(OrderEntity.releasesStock('CANCELED')).toBe(true);
    expect(OrderEntity.releasesStock('REFUNDED')).toBe(true);
    expect(OrderEntity.releasesStock('SHIPPED')).toBe(false);
  });
});
