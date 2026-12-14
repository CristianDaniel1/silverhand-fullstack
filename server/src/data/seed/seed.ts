import { BcryptAdapter } from '../../config/bcrypt.adapter.ts';
import { prisma } from '../postgres/index.ts';
import { instrumentsData, usersData } from './data.ts';

(async () => {
  await main();

  await prisma.$disconnect();
})();

async function main() {
  await Promise.all([
    prisma.$transaction([prisma.orderItem.deleteMany(), prisma.order.deleteMany()]),
    prisma.$transaction([prisma.cartItem.deleteMany(), prisma.cart.deleteMany()]),
  ]);

  await Promise.all([prisma.instrument.deleteMany(), prisma.user.deleteMany()]);

  const users = await Promise.all(
    usersData.map(async (user) => ({
      ...user,
      password: await BcryptAdapter.hashAsync(user.password),
    })),
  );

  await Promise.all([
    prisma.user.createMany({
      data: users,
    }),
    prisma.instrument.createMany({
      data: instrumentsData,
    }),
  ]);
}
