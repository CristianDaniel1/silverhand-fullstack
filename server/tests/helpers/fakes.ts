import { vi } from 'vitest';
import { CartEntity } from '../../src/domain/entities/cart.entity.ts';
import { CartItemEntity } from '../../src/domain/entities/cart-item.entity.ts';
import { Role, UserEntity } from '../../src/domain/entities/user.entity.ts';
import type { CartItemRepository } from '../../src/domain/repositories/cart-item.repository.ts';
import type { CartRepository } from '../../src/domain/repositories/cart.repository.ts';
import type { UserRepository } from '../../src/domain/repositories/user.repository.ts';
import { CustomError } from '../../src/shared/errors/custom.error.ts';

export const ALICE_ID = '11111111-1111-4111-8111-111111111111';
export const BOB_ID = '22222222-2222-4222-8222-222222222222';
export const ADMIN_ID = '33333333-3333-4333-8333-333333333333';

export const buildUser = (id: string, role: Role = Role.USER): UserEntity =>
  UserEntity.fromObject({
    id,
    name: `User ${id.slice(0, 4)}`,
    email: `${id.slice(0, 4)}@silverhand.test`,
    cpf: id.slice(0, 11),
    password: 'hashed-password',
    zipCode: '01001000',
    address: 'Rua Night City, 2077',
    role,
    createdAt: new Date('2026-01-01'),
    updatedAt: new Date('2026-01-01'),
  });

/** Alice owns cart 1 with item 10; Bob owns cart 2 with item 20. */
export const createCartFakes = () => {
  const carts = [
    CartEntity.fromObject({ id: 1, userId: ALICE_ID, items: [] }),
    CartEntity.fromObject({ id: 2, userId: BOB_ID, items: [] }),
  ];
  const items = new Map<number, CartItemEntity>([
    [10, CartItemEntity.fromObject({ id: 10, cartId: 1, instrumentId: 5, quantity: 2 })],
    [20, CartItemEntity.fromObject({ id: 20, cartId: 2, instrumentId: 6, quantity: 1 })],
  ]);

  const cartRepository = {
    findByUserId: async (userId: string) => carts.find((cart) => cart.userId === userId) ?? null,
  } as unknown as CartRepository;

  const cartItemRepository = {
    findById: async (id: number) => {
      const item = items.get(id);
      if (!item) throw CustomError.notFound('Não foi encontrado o item');
      return item;
    },
    deleteById: vi.fn(async (id: number) => {
      const item = items.get(id);
      items.delete(id);
      return item;
    }),
    updateById: vi.fn(async ({ id, quantity }: { id: number; quantity: number }) => {
      const item = items.get(id);
      if (!item) throw CustomError.notFound('Não foi encontrado o item');
      item.quantity = quantity;
      return item;
    }),
  } as unknown as CartItemRepository;

  return { cartRepository, cartItemRepository, items };
};

/** In-memory user repository with Alice, Bob and an admin. */
export const createUserFakes = () => {
  const users = new Map<string, UserEntity>([
    [ALICE_ID, buildUser(ALICE_ID)],
    [BOB_ID, buildUser(BOB_ID)],
    [ADMIN_ID, buildUser(ADMIN_ID, Role.ADMIN)],
  ]);

  const userRepository = {
    findById: async (id: string) => {
      const user = users.get(id);
      if (!user) throw CustomError.notFound('Usuário não encontrado');
      return user;
    },
    findByEmail: async (email: string) => {
      const user = [...users.values()].find((candidate) => candidate.email === email);
      if (!user) throw CustomError.badRequest('E-mail ou senha incorretos');
      return user;
    },
    create: vi.fn(async (dto: Record<string, unknown>) =>
      UserEntity.fromObject({
        ...dto,
        id: '44444444-4444-4444-8444-444444444444',
        createdAt: new Date(),
        updatedAt: new Date(),
      }),
    ),
    updateById: vi.fn(async (dto: { id: string; values: Record<string, unknown> }) => {
      const user = users.get(dto.id);
      if (!user) throw CustomError.notFound('Usuário não encontrado');
      Object.assign(user, dto.values);
      return user;
    }),
    updateResetTokenByEmail: vi.fn(async () => undefined),
  } as unknown as UserRepository;

  return { userRepository, users };
};
