import { Response } from 'express';
import { CookieParserAdapter } from '../../../config/cookie-parser.adapter';
import { UserEntity } from '../../../domain/entities/user.entity';
import { UserRepository } from '../../../domain/repositories/user.repository';
import { EmailService } from '../../../presentation/emails/email.service';
import { CustomError } from '../../../shared/errors/custom.error';
import { resetPasswordEmail } from '../../../shared/templates/request-password';

export interface RequestPasswordResetUseCase {
  execute(email: string, res: Response): Promise<void>;
}

export class RequestPasswordReset implements RequestPasswordResetUseCase {
  constructor(
    private readonly userRepository: UserRepository,
    private readonly emailService: EmailService
  ) {}

  private async findUserByEmail(email: string): Promise<UserEntity | null> {
    try {
      return await this.userRepository.findByEmail(email);
    } catch (error) {
      if (error instanceof CustomError && error.statusCode < 500) return null;
      throw error;
    }
  }

  public async execute(email: string, res: Response): Promise<void> {
    const user = await this.findUserByEmail(email);

    // Unknown e-mails get the same response as known ones, so accounts cannot be enumerated.
    if (!user) return;

    const resetToken = crypto.randomUUID();
    const expiresAt = new Date(Date.now() + 1000 * 60 * 30);

    await this.userRepository.updateResetTokenByEmail(
      email,
      resetToken,
      expiresAt
    );

    CookieParserAdapter.generateCookieWithOptions(
      'reset_token',
      resetToken,
      res,
      { maxAge: 1000 * 60 * 30 }
    );

    const resetLink = `http://localhost:5173/reset-senha`;

    const emailSended = await this.emailService.sendEmail({
      to: user.email,
      subject: 'Recuperação de senha',
      htmlBody: resetPasswordEmail(user.name, resetLink),
    });

    if (!emailSended)
      throw CustomError.internalServer('Erro ao enviar o e-mail');
  }
}
