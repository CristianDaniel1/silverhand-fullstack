import type { UserRepository } from '../../../domain/users/repositories/user.repository.ts';
import type { Clock } from '../../ports/clock.port.ts';
import type { EmailService } from '../../ports/email.port.ts';
import type { ErrorReporter } from '../../ports/error-reporter.port.ts';
import type { MailMessage } from '../../ports/interfaces/mail-message.interface.ts';
import type { ResetPasswordEmailTemplate } from '../../ports/reset-password-email-template.port.ts';
import type { TokenService } from '../../ports/token.port.ts';
import { RESET_TOKEN_TTL_MS } from '../constants/auth.constants.ts';
import type { RequestPasswordResetDto } from '../dtos/request-password-reset.dto.ts';

export interface RequestPasswordResetUseCase {
  execute(dto: RequestPasswordResetDto): Promise<void>;
}

/**
 * Sends a password reset link by e-mail. Unknown e-mails get the same silent success,
 * so the endpoint cannot be used to discover accounts. For the same reason the response does
 * not wait for the e-mail, and a delivery failure is only reported.
 */
export class RequestPasswordReset implements RequestPasswordResetUseCase {
  constructor(
    private readonly userRepository: UserRepository,
    private readonly tokenService: TokenService,
    private readonly emailService: EmailService,
    private readonly emailTemplate: ResetPasswordEmailTemplate,
    private readonly errorReporter: ErrorReporter,
    private readonly clock: Clock,
    /** Store page that receives the token, such as https://store/reset-senha. */
    private readonly resetPageUrl: string,
  ) {}

  async execute({ email }: RequestPasswordResetDto): Promise<void> {
    const user = await this.userRepository.findByEmail(email);
    if (!user) return;

    const token = this.tokenService.generateOpaqueToken();
    const expiresAt = new Date(this.clock.now().getTime() + RESET_TOKEN_TTL_MS);
    await this.userRepository.setResetToken(user.id, this.tokenService.hashToken(token), expiresAt);

    const resetLink = `${this.resetPageUrl}?token=${encodeURIComponent(token)}`;
    const message = this.emailTemplate.render({ to: user.email, name: user.name, resetLink });
    void this.deliver(message);
  }

  private async deliver(message: MailMessage): Promise<void> {
    try {
      await this.emailService.send(message);
    } catch (error) {
      this.errorReporter.report('auth: send password reset e-mail', error);
    }
  }
}
