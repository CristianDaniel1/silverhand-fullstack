import { CustomError } from '../../../domain/shared/errors/custom.error.ts';
import type { UserRepository } from '../../../domain/users/repositories/user.repository.ts';
import type { PasswordHasher } from '../../ports/password-hasher.port.ts';
import type { AuthenticatedUserDto } from '../dtos/authenticated-user.dto.ts';
import type { LoginUserDto } from '../dtos/login-user.dto.ts';
import type { SessionIssuerService } from '../services/session-issuer.service.ts';

export interface LoginUserUseCase {
  execute(dto: LoginUserDto): Promise<AuthenticatedUserDto>;
}

export class LoginUser implements LoginUserUseCase {
  constructor(
    private readonly userRepository: UserRepository,
    private readonly passwordHasher: PasswordHasher,
    private readonly sessionIssuer: SessionIssuerService,
  ) {}

  private static invalidCredentials() {
    return CustomError.unauthorized('INVALID_CREDENTIALS', 'E-mail ou senha incorretos');
  }

  async execute({ email, password, userAgent }: LoginUserDto): Promise<AuthenticatedUserDto> {
    const user = await this.userRepository.findByEmail(email);
    if (!user) throw LoginUser.invalidCredentials();

    const isPasswordValid = await this.passwordHasher.compare(password, user.password);
    if (!isPasswordValid) throw LoginUser.invalidCredentials();

    const tokens = await this.sessionIssuer.issue(user.id, userAgent);
    return { user, tokens };
  }
}
