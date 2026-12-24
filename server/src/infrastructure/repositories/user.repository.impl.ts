import type { Page } from '../../domain/shared/interfaces/page.interface.ts';
import type { Role } from '../../domain/users/constants/role.constants.ts';
import type { UserEntity } from '../../domain/users/entities/user.entity.ts';
import type { NewUser } from '../../domain/users/interfaces/new-user.interface.ts';
import type {
  UniqueUserField,
  UniqueUserFields,
} from '../../domain/users/interfaces/unique-user-fields.interface.ts';
import type { UserFilters } from '../../domain/users/interfaces/user-filters.interface.ts';
import type { UserProfileUpdate } from '../../domain/users/interfaces/user-profile-update.interface.ts';
import type { UserRepository } from '../../domain/users/repositories/user.repository.ts';
import type { PrismaDb } from '../../data/postgres/index.ts';
import type { Prisma } from '../../generated/prisma/client.ts';
import { UserMapper } from '../mappers/user.mapper.ts';

export class UserRepositoryImpl implements UserRepository {
  constructor(private readonly db: PrismaDb) {}

  async findById(id: string): Promise<UserEntity | null> {
    const row = await this.db.user.findUnique({ where: { id } });
    return row && UserMapper.toEntity(row);
  }

  async findByEmail(email: string): Promise<UserEntity | null> {
    const row = await this.db.user.findUnique({ where: { email } });
    return row && UserMapper.toEntity(row);
  }

  async findMany({ search, page, limit }: UserFilters): Promise<Page<UserEntity>> {
    const where: Prisma.UserWhereInput = search
      ? {
          OR: [
            { name: { contains: search, mode: 'insensitive' } },
            { email: { contains: search, mode: 'insensitive' } },
          ],
        }
      : {};
    const [rows, total] = await Promise.all([
      this.db.user.findMany({
        where,
        orderBy: [{ createdAt: 'desc' }, { id: 'asc' }],
        skip: (page - 1) * limit,
        take: limit,
      }),
      this.db.user.count({ where }),
    ]);
    return { items: rows.map((row) => UserMapper.toEntity(row)), total };
  }

  async findConflict(
    { email, cpf }: UniqueUserFields,
    exceptId?: string,
  ): Promise<UniqueUserField | null> {
    const conditions: Prisma.UserWhereInput[] = [];
    if (email) conditions.push({ email });
    if (cpf) conditions.push({ cpf });
    if (!conditions.length) return null;

    const row = await this.db.user.findFirst({
      where: { OR: conditions, ...(exceptId && { id: { not: exceptId } }) },
      select: { email: true },
    });
    if (!row) return null;
    return row.email === email ? 'email' : 'cpf';
  }

  async create(user: NewUser): Promise<UserEntity> {
    const row = await this.db.user.create({ data: user });
    return UserMapper.toEntity(row);
  }

  async update(id: string, data: UserProfileUpdate): Promise<UserEntity> {
    const row = await this.db.user.update({ where: { id }, data });
    return UserMapper.toEntity(row);
  }

  async updatePassword(id: string, passwordHash: string): Promise<void> {
    await this.db.user.update({ where: { id }, data: { password: passwordHash } });
  }

  async updateRole(id: string, role: Role): Promise<UserEntity> {
    const row = await this.db.user.update({ where: { id }, data: { role } });
    return UserMapper.toEntity(row);
  }

  async setResetToken(id: string, tokenHash: string, expiresAt: Date): Promise<void> {
    await this.db.user.update({
      where: { id },
      data: { resetTokenHash: tokenHash, resetTokenExpiresAt: expiresAt },
    });
  }

  async findByResetToken(tokenHash: string, now: Date): Promise<UserEntity | null> {
    const row = await this.db.user.findFirst({
      where: { resetTokenHash: tokenHash, resetTokenExpiresAt: { gt: now } },
    });
    return row && UserMapper.toEntity(row);
  }

  async resetPassword(tokenHash: string, passwordHash: string, now: Date): Promise<boolean> {
    const { count } = await this.db.user.updateMany({
      where: { resetTokenHash: tokenHash, resetTokenExpiresAt: { gt: now } },
      data: { password: passwordHash, resetTokenHash: null, resetTokenExpiresAt: null },
    });
    return count === 1;
  }

  async hasOrders(id: string): Promise<boolean> {
    const orderCount = await this.db.order.count({ where: { userId: id } });
    return orderCount > 0;
  }

  async delete(id: string): Promise<void> {
    await this.db.user.delete({ where: { id } });
  }
}
