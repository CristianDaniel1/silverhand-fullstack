import { CustomError } from '../../../domain/shared/errors/custom.error.ts';
import type { UserRepository } from '../../../domain/users/repositories/user.repository.ts';
import type { PasswordHasher } from '../../ports/password-hasher.port.ts';
import { ACCOUNT_CONFLICT_MESSAGES } from '../../users/constants/user.constants.ts';
import type { AuthenticatedUserDto } from '../dtos/authenticated-user.dto.ts';
import type { RegisterUserDto } from '../dtos/register-user.dto.ts';
import type { SessionIssuerService } from '../services/session-issuer.service.ts';

export interface RegisterUserUseCase {
  execute(dto: RegisterUserDto): Promise<AuthenticatedUserDto>;
}

/** Creates a customer account and signs it in. */
export class RegisterUser implements RegisterUserUseCase {
  constructor(
    private readonly userRepository: UserRepository,
    private readonly passwordHasher: PasswordHasher,
    private readonly sessionIssuer: SessionIssuerService,
  ) {}

  async execute({ userAgent, ...dto }: RegisterUserDto): Promise<AuthenticatedUserDto> {
    const conflictingField = await this.userRepository.findConflict({
      email: dto.email,
      cpf: dto.cpf,
    });
    if (conflictingField) {
      throw CustomError.conflict('ACCOUNT_EXISTS', ACCOUNT_CONFLICT_MESSAGES[conflictingField]);
    }

    const passwordHash = await this.passwordHasher.hash(dto.password);
    const user = await this.userRepository.create({
      ...dto,
      password: passwordHash,
      role: 'USER_ROLE',
    });
    const tokens = await this.sessionIssuer.issue(user.id, userAgent);

    return { user, tokens };
  }
}
