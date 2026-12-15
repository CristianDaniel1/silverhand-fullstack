export interface MailerConfig {
  from: string;
  /** SMTP host such as Mailpit; takes precedence over `service`. */
  host?: string;
  port: number;
  service: string;
  password: string;
}
