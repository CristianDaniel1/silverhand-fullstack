import nodemailer from 'nodemailer';
import {
  MAILER_EMAIL,
  MAILER_HOST,
  MAILER_PORT,
  MAILER_SECRET_KEY,
  MAILER_SERVICE,
} from '../../config/envs.ts';

export interface SendMailOptions {
  to: string | string[];
  subject: string;
  htmlBody: string;
  attachements?: Attachement[];
}

export interface Attachement {
  filename: string;
  path: string;
}

/** SMTP host (local Mailpit) when configured, otherwise a named provider such as gmail. */
const createTransporter = () => {
  if (MAILER_HOST) {
    return nodemailer.createTransport({
      host: MAILER_HOST,
      port: MAILER_PORT,
      secure: false,
      auth: MAILER_SECRET_KEY ? { user: MAILER_EMAIL, pass: MAILER_SECRET_KEY } : undefined,
    });
  }

  return nodemailer.createTransport({
    service: MAILER_SERVICE,
    auth: {
      user: MAILER_EMAIL,
      pass: MAILER_SECRET_KEY,
    },
  });
};

export class EmailService {
  private transporter = createTransporter();

  async sendEmail(options: SendMailOptions): Promise<boolean> {
    const { to, subject, htmlBody, attachements = [] } = options;

    try {
      await this.transporter.sendMail({
        from: MAILER_EMAIL,
        to: to,
        subject: subject,
        html: htmlBody,
        attachments: attachements,
      });

      return true;
    } catch (error) {
      console.error(error);
      return false;
    }
  }
}
