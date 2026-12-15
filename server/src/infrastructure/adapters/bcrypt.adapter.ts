import { compare, hash } from 'bcryptjs';
import type { PasswordHasher } from '../../application/ports/password-hasher.port.ts';
import { BCRYPT_COST } from '../constants/security.constants.ts';

export class BcryptAdapter implements PasswordHasher {
  hash(password: string): Promise<string> {
    return hash(password, BCRYPT_COST);
  }

  compare(password: string, passwordHash: string): Promise<boolean> {
    return compare(password, passwordHash);
  }
}
