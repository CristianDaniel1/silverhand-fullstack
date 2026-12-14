import { describe, test, expect, vi } from 'vitest';
import type { Mock } from 'vitest';
import type { Response } from 'express';
import { RequestPasswordReset } from '../../src/application/auth/use-cases/send-request-password-reset.ts';
import { DeleteCartItem } from '../../src/application/carts/use-cases/delete-item.ts';
import { UpdateCartItem } from '../../src/application/carts/use-cases/update-item.ts';
import { UpdateCartItemDto } from '../../src/application/carts/dtos/update-cart-item.dtos.ts';
import { CreateUserDto } from '../../src/application/users/dtos/create-user.dto.ts';
import { UpdateUserDto } from '../../src/application/users/dtos/update-user.dto.ts';
import { CreateUser } from '../../src/application/users/use-cases/create-user.ts';
import { GetUser } from '../../src/application/users/use-cases/get-user.ts';
import { UpdateUser } from '../../src/application/users/use-cases/update-user.ts';
import { BcryptAdapter } from '../../src/config/bcrypt.adapter.ts';
import { Role } from '../../src/domain/entities/user.entity.ts';
import type { EmailService } from '../../src/presentation/emails/email.service.ts';
import { CustomError } from '../../src/shared/errors/custom.error.ts';
import { ADMIN_ID, ALICE_ID, BOB_ID, createCartFakes, createUserFakes } from '../helpers/fakes.ts';

vi.mock('../../src/config/cloudinary.ts', () => ({
  __esModule: true,
  default: { uploader: { upload: vi.fn() } },
}));

const expectStatus = async (promise: Promise<unknown>, statusCode: number) => {
  await expect(promise).rejects.toBeInstanceOf(CustomError);
  await expect(promise).rejects.toMatchObject({ statusCode });
};

describe('Cart item ownership', () => {
  test('a user cannot update an item from another cart', async () => {
    const { cartRepository, cartItemRepository } = createCartFakes();
    const useCase = new UpdateCartItem(cartItemRepository, cartRepository);

    await expectStatus(
      useCase.execute(UpdateCartItemDto.create({ id: 20, quantity: 1 }), ALICE_ID),
      404,
    );
    expect(cartItemRepository.updateById).not.toHaveBeenCalled();
  });

  test('a user can update an item from their own cart', async () => {
    const { cartRepository, cartItemRepository } = createCartFakes();
    const useCase = new UpdateCartItem(cartItemRepository, cartRepository);

    const item = await useCase.execute(UpdateCartItemDto.create({ id: 10, quantity: 1 }), ALICE_ID);

    expect(item.quantity).toBe(3);
  });

  test('a user cannot delete an item from another cart', async () => {
    const { cartRepository, cartItemRepository, items } = createCartFakes();
    const useCase = new DeleteCartItem(cartItemRepository, cartRepository);

    await expectStatus(useCase.execute(20, ALICE_ID), 404);
    expect(items.has(20)).toBe(true);
  });

  test('a user without a cart cannot touch any item', async () => {
    const { cartRepository, cartItemRepository } = createCartFakes();
    const useCase = new DeleteCartItem(cartItemRepository, cartRepository);

    await expectStatus(useCase.execute(10, ADMIN_ID), 404);
  });
});

describe('User access rules', () => {
  test('a user cannot read another user', async () => {
    const { userRepository, users } = createUserFakes();
    const useCase = new GetUser(userRepository);

    await expectStatus(useCase.execute(BOB_ID, users.get(ALICE_ID)), 403);
  });

  test('a user can read themselves and an admin can read anyone', async () => {
    const { userRepository, users } = createUserFakes();
    const useCase = new GetUser(userRepository);

    await expect(useCase.execute(ALICE_ID, users.get(ALICE_ID))).resolves.toMatchObject({
      id: ALICE_ID,
    });
    await expect(useCase.execute(ALICE_ID, users.get(ADMIN_ID))).resolves.toMatchObject({
      id: ALICE_ID,
    });
  });

  test('a user cannot update another user', async () => {
    const { userRepository, users } = createUserFakes();
    const useCase = new UpdateUser(userRepository);

    await expectStatus(
      useCase.execute(UpdateUserDto.create({ id: BOB_ID, name: 'Hacker' }), users.get(ALICE_ID)),
      403,
    );
  });

  test('a user cannot promote themselves to admin', async () => {
    const { userRepository, users } = createUserFakes();
    const useCase = new UpdateUser(userRepository);

    const updated = await useCase.execute(
      UpdateUserDto.create({ id: ALICE_ID, role: Role.ADMIN }),
      users.get(ALICE_ID),
    );

    expect(updated.role).toBe(Role.USER);
    expect(users.get(ALICE_ID)?.role).toBe(Role.USER);
  });

  test('a password changed through the profile is stored hashed', async () => {
    const { userRepository, users } = createUserFakes();
    const useCase = new UpdateUser(userRepository);

    await useCase.execute(
      UpdateUserDto.create({ id: ALICE_ID, password: 'nova-senha' }),
      users.get(ALICE_ID),
    );

    const storedPassword = users.get(ALICE_ID)?.password ?? '';
    expect(storedPassword).not.toBe('nova-senha');
    await expect(BcryptAdapter.compareAsync('nova-senha', storedPassword)).resolves.toBe(true);
  });

  test('users created by an admin get a hashed password and it is not returned', async () => {
    const { userRepository } = createUserFakes();
    const useCase = new CreateUser(userRepository);

    const created = await useCase.execute(
      CreateUserDto.create({
        name: 'Kerry Eurodyne',
        email: 'kerry@silverhand.test',
        cpf: '12345678901',
        password: 'samurai77',
        zipCode: '01001000',
        address: 'Rua Night City, 2077',
      }),
    );

    const storedDto = (userRepository.create as Mock).mock.calls[0]?.[0];
    expect(storedDto.password).not.toBe('samurai77');
    expect(created).not.toHaveProperty('password');
  });
});

describe('Password reset request', () => {
  const createEmailService = () =>
    ({ sendEmail: vi.fn(async () => true) }) as unknown as EmailService;
  const createResponse = () => ({ cookie: vi.fn() }) as unknown as Response;

  test('an unknown e-mail resolves silently without sending anything', async () => {
    const { userRepository } = createUserFakes();
    const emailService = createEmailService();
    const useCase = new RequestPasswordReset(userRepository, emailService);

    await expect(
      useCase.execute('ninguem@silverhand.test', createResponse()),
    ).resolves.toBeUndefined();
    expect(emailService.sendEmail).not.toHaveBeenCalled();
  });

  test('a known e-mail receives the reset e-mail', async () => {
    const { userRepository, users } = createUserFakes();
    const emailService = createEmailService();
    const useCase = new RequestPasswordReset(userRepository, emailService);

    await useCase.execute(users.get(ALICE_ID)?.email ?? '', createResponse());

    expect(emailService.sendEmail).toHaveBeenCalledTimes(1);
  });
});
