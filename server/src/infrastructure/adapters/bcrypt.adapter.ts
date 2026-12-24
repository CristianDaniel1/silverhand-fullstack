import { randomUUID } from 'node:crypto';
import { compare, hash } from 'bcryptjs';
import type { PasswordHasher } from '../../application/ports/password-hasher.port.ts';
import { BCRYPT_COST } from '../constants/security.constants.ts';

export class BcryptAdapter implements PasswordHasher {
  /** Hash of a password nobody has, compared when the account does not exist. */
  private readonly unusableHash = hash(randomUUID(), BCRYPT_COST);

  hash(password: string): Promise<string> {
    return hash(password, BCRYPT_COST);
  }

  async compare(password: string, passwordHash?: string): Promise<boolean> {
    const comparedHash = passwordHash ?? (await this.unusableHash);
    const isMatch = await compare(password, comparedHash);
    return isMatch && passwordHash !== undefined;
  }
}
