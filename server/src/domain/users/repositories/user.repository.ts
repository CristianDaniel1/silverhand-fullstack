import type { Page } from '../../shared/interfaces/page.interface.ts';
import type { Role } from '../constants/role.constants.ts';
import type { UserEntity } from '../entities/user.entity.ts';
import type { NewUser } from '../interfaces/new-user.interface.ts';
import type {
  UniqueUserField,
  UniqueUserFields,
} from '../interfaces/unique-user-fields.interface.ts';
import type { UserFilters } from '../interfaces/user-filters.interface.ts';
import type { UserProfileUpdate } from '../interfaces/user-profile-update.interface.ts';

export abstract class UserRepository {
  abstract findById(id: string): Promise<UserEntity | null>;
  abstract findByEmail(email: string): Promise<UserEntity | null>;
  abstract findMany(filters: UserFilters): Promise<Page<UserEntity>>;
  /** Which unique field another user already uses, if any. */
  abstract findConflict(
    fields: UniqueUserFields,
    exceptId?: string,
  ): Promise<UniqueUserField | null>;
  abstract create(user: NewUser): Promise<UserEntity>;
  abstract update(id: string, data: UserProfileUpdate): Promise<UserEntity>;
  abstract updatePassword(id: string, passwordHash: string): Promise<void>;
  abstract updateRole(id: string, role: Role): Promise<UserEntity>;
  abstract setResetToken(id: string, tokenHash: string, expiresAt: Date): Promise<void>;
  /** Finds the user owning a valid (unexpired) reset token. */
  abstract findByResetToken(tokenHash: string, now: Date): Promise<UserEntity | null>;
  /**
   * Sets the password and uses up the reset token in one step, so a token works only once.
   *
   * @returns Whether the token was still valid.
   */
  abstract resetPassword(tokenHash: string, passwordHash: string, now: Date): Promise<boolean>;
  abstract hasOrders(id: string): Promise<boolean>;
  abstract delete(id: string): Promise<void>;
}
