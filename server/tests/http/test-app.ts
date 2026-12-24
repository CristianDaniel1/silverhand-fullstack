import request from 'supertest';
import type { EmailService } from '../../src/application/ports/email.port.ts';
import type { ImageStorage } from '../../src/application/ports/image-storage.port.ts';
import type { ImageUpload } from '../../src/application/ports/interfaces/image-upload.interface.ts';
import type { MailMessage } from '../../src/application/ports/interfaces/mail-message.interface.ts';
import { envs } from '../../src/config/envs.ts';
import { AppContainer } from '../../src/main/app.container.ts';

export const API = '/api/v1';

/** Captures e-mails instead of sending them, so tests can read reset links. */
export class MemoryEmailService implements EmailService {
  readonly sent: MailMessage[] = [];

  async send(message: MailMessage): Promise<void> {
    this.sent.push(message);
  }

  lastResetToken(): string | undefined {
    const html = this.sent.at(-1)?.html ?? '';
    return html.match(/token=([^"&]+)/)?.[1];
  }
}

export class MemoryImageStorage implements ImageStorage {
  readonly uploads: { folder: string; size: number }[] = [];

  async upload({ buffer, folder }: ImageUpload): Promise<string> {
    this.uploads.push({ folder, size: buffer.length });
    return `https://images.test/${folder}/${this.uploads.length}.png`;
  }
}

export const mailer = new MemoryEmailService();
export const imageStorage = new MemoryImageStorage();

const container = new AppContainer(envs, { emailService: mailer, imageStorage });

export const app = container.server.app;
export const prisma = container.prisma;

/** Empties every table, so each test starts from a known state. */
export const resetDatabase = async () => {
  await prisma.$executeRawUnsafe(
    'TRUNCATE TABLE reviews, payments, order_items, orders, cart_items, carts, sessions, instrument_images, instruments, users RESTART IDENTITY CASCADE',
  );
  mailer.sent.length = 0;
  imageStorage.uploads.length = 0;
};

export const agent = () => request.agent(app);
