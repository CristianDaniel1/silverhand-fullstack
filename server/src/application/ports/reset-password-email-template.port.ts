import type { MailMessage } from './interfaces/mail-message.interface.ts';
import type { ResetPasswordEmail } from './interfaces/reset-password-email.interface.ts';

/** Renders the password reset e-mail (the look belongs to infrastructure). */
export abstract class ResetPasswordEmailTemplate {
  abstract render(email: ResetPasswordEmail): MailMessage;
}
