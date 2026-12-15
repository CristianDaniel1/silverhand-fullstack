import nodemailer, { type Transporter } from 'nodemailer';
import type { EmailService } from '../../application/ports/email.port.ts';
import type { MailMessage } from '../../application/ports/interfaces/mail-message.interface.ts';
import type { MailerConfig } from '../interfaces/mailer-config.interface.ts';

export class NodemailerAdapter implements EmailService {
  private readonly transporter: Transporter;

  constructor(private readonly config: MailerConfig) {
    this.transporter = NodemailerAdapter.createTransport(config);
  }

  /** An SMTP host (such as Mailpit) wins over a named service (such as gmail). */
  private static createTransport({ from, host, port, service, password }: MailerConfig) {
    if (host) {
      const auth = password ? { user: from, pass: password } : undefined;
      return nodemailer.createTransport({ host, port, secure: false, auth });
    }

    return nodemailer.createTransport({ service, auth: { user: from, pass: password } });
  }

  async send({ to, subject, html }: MailMessage): Promise<void> {
    await this.transporter.sendMail({ from: this.config.from, to, subject, html });
  }
}
