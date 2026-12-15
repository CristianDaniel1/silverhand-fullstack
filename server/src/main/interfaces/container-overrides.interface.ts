import type { Clock } from '../../application/ports/clock.port.ts';
import type { EmailService } from '../../application/ports/email.port.ts';
import type { ImageStorage } from '../../application/ports/image-storage.port.ts';
import type { PaymentGateway } from '../../application/ports/payment-gateway.port.ts';

/** Adapters that tests can replace (e-mail, payments, images, time). */
export interface ContainerOverrides {
  emailService?: EmailService;
  paymentGateway?: PaymentGateway;
  imageStorage?: ImageStorage;
  clock?: Clock;
}
