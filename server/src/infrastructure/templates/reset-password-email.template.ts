import type { MailMessage } from '../../application/ports/interfaces/mail-message.interface.ts';
import type { ResetPasswordEmail } from '../../application/ports/interfaces/reset-password-email.interface.ts';
import type { ResetPasswordEmailTemplate } from '../../application/ports/reset-password-email-template.port.ts';

/** Password reset e-mail, in the store's dark-and-red look. */
export class ResetPasswordEmailHtmlTemplate implements ResetPasswordEmailTemplate {
  private static escapeHtml(text: string): string {
    return text.replace(/[&<>"']/g, (character) => `&#${character.charCodeAt(0)};`);
  }

  render({ to, name, resetLink }: ResetPasswordEmail): MailMessage {
    const firstName = ResetPasswordEmailHtmlTemplate.escapeHtml(name.split(' ')[0] ?? name);
    const safeLink = ResetPasswordEmailHtmlTemplate.escapeHtml(resetLink);

    return {
      to,
      subject: 'SilverHand: redefinição de senha',
      html: `<!doctype html>
<html lang="pt-BR">
  <body style="margin:0;padding:32px 16px;background:#0e0c0d;font-family:Arial,Helvetica,sans-serif;color:#efe9e1">
    <table role="presentation" width="100%" style="max-width:520px;margin:0 auto">
      <tr><td style="font-size:24px;font-weight:bold;padding-bottom:24px">Silver<span style="color:#e54b40">Hand</span></td></tr>
      <tr><td style="font-size:16px;line-height:1.6">
        <p>Fala, ${firstName}.</p>
        <p>Alguém (esperamos que você) pediu para redefinir a senha da sua conta. O link vale por 30 minutos e só funciona uma vez.</p>
        <p style="padding:16px 0">
          <a href="${safeLink}" style="background:#e54b40;color:#0e0c0d;padding:12px 24px;text-decoration:none;font-weight:bold;border-radius:4px">Redefinir senha</a>
        </p>
        <p style="color:#b9bec4;font-size:14px">Se não foi você, ignore este e-mail: a sua senha continua a mesma.</p>
      </td></tr>
    </table>
  </body>
</html>`,
    };
  }
}
