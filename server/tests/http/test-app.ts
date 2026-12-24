import request from 'supertest';
import type { EmailService } from '../../src/application/ports/email.port.ts';
import type { ImageStorage } from '../../src/application/ports/image-storage.port.ts';
import type { ImageUpload } from '../../src/application/ports/interfaces/image-upload.interface.ts';
import type { CardChargeRequest } from '../../src/application/ports/interfaces/card-charge-request.interface.ts';
import type { MailMessage } from '../../src/application/ports/interfaces/mail-message.interface.ts';
import type { PaymentGateway } from '../../src/application/ports/payment-gateway.port.ts';
import { envs } from '../../src/config/envs.ts';
import { FakePaymentGatewayAdapter } from '../../src/infrastructure/adapters/fake-payment-gateway.adapter.ts';
import { AppContainer } from '../../src/main/app.container.ts';

export const API = '/api/v1';

/** Captures e-mails instead of sending them, so tests can read reset links. */
export class MemoryEmailService implements EmailService {
  readonly sent: MailMessage[] = [];
  isDown = false;

  async send(message: MailMessage): Promise<void> {
    if (this.isDown) throw new Error('SMTP server unavailable');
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

/** The simulated gateway, with failures and pauses that tests can turn on. */
export class TestPaymentGateway extends FakePaymentGatewayAdapter {
  readonly refunds: string[] = [];
  isDown = false;
  /** Runs while a card is being charged, before the gateway answers. */
  duringCharge?: () => Promise<unknown>;

  override async createPixCharge(...charge: Parameters<PaymentGateway['createPixCharge']>) {
    if (this.isDown) throw new Error('Payment gateway unavailable');
    return super.createPixCharge(...charge);
  }

  override async chargeCard(request: CardChargeRequest) {
    if (this.isDown) throw new Error('Payment gateway unavailable');
    await this.duringCharge?.();
    return super.chargeCard(request);
  }

  override async refund(providerRef = ''): Promise<void> {
    if (this.isDown) throw new Error('Payment gateway unavailable');
    this.refunds.push(providerRef);
  }

  reset() {
    this.refunds.length = 0;
    this.isDown = false;
    this.duringCharge = undefined;
  }
}

export const paymentGateway = new TestPaymentGateway();
export const mailer = new MemoryEmailService();
export const imageStorage = new MemoryImageStorage();

const container = new AppContainer(envs, { emailService: mailer, imageStorage, paymentGateway });

export const app = container.server.app;
export const prisma = container.prisma;
export const { expirePendingOrders } = container;

/** Empties every table, so each test starts from a known state. */
export const resetDatabase = async () => {
  await prisma.$executeRawUnsafe(
    'TRUNCATE TABLE reviews, payments, order_items, orders, cart_items, carts, sessions, instrument_images, instruments, users RESTART IDENTITY CASCADE',
  );
  mailer.sent.length = 0;
  mailer.isDown = false;
  paymentGateway.reset();
  imageStorage.uploads.length = 0;
};

export const agent = () => request.agent(app);
