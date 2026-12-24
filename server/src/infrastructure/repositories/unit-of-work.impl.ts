import type { TransactionalRepositories } from '../../application/ports/interfaces/transactional-repositories.interface.ts';
import type { UnitOfWork } from '../../application/ports/unit-of-work.port.ts';
import type { PrismaClient } from '../../generated/prisma/client.ts';
import { CartRepositoryImpl } from './cart.repository.impl.ts';
import { InstrumentRepositoryImpl } from './instrument.repository.impl.ts';
import { OrderRepositoryImpl } from './order.repository.impl.ts';
import { SessionRepositoryImpl } from './session.repository.impl.ts';
import { UserRepositoryImpl } from './user.repository.impl.ts';

/** Runs work in a Prisma transaction, with repositories bound to it. */
export class UnitOfWorkImpl implements UnitOfWork {
  constructor(private readonly prisma: PrismaClient) {}

  run<Result>(work: (repositories: TransactionalRepositories) => Promise<Result>): Promise<Result> {
    return this.prisma.$transaction((transaction) =>
      work({
        instrumentRepository: new InstrumentRepositoryImpl(transaction),
        cartRepository: new CartRepositoryImpl(transaction),
        orderRepository: new OrderRepositoryImpl(transaction),
        userRepository: new UserRepositoryImpl(transaction),
        sessionRepository: new SessionRepositoryImpl(transaction),
      }),
    );
  }
}
