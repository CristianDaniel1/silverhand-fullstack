import type { MailMessage } from './interfaces/mail-message.interface.ts';

export abstract class EmailService {
  abstract send(message: MailMessage): Promise<void>;
}
