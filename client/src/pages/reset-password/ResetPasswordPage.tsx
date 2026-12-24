import { useSearchParams } from 'react-router';
import johnnyImage from '@/assets/johnny.webp';
import { ResetPasswordForm } from '@/features/auth/forms';
import { AuthBackdropLayout } from '@/shared/components/layout/AuthBackdropLayout';
import { ButtonLink } from '@/shared/components/ui/ButtonLink';
import { EmptyState } from '@/shared/components/ui/EmptyState';
import { PrivatePageMeta } from '@/shared/components/seo/PrivatePageMeta';
import { ROUTES } from '@/shared/constants/routes.constants';
import { useJohnnyLine } from '@/shared/hooks/useJohnnyLine';

/** Opened from the e-mailed link, which carries the reset token (?token=). */
export const ResetPasswordPage = () => {
  const [searchParams] = useSearchParams();
  const token = searchParams.get('token');
  const johnnyLine = useJohnnyLine('resetPassword');

  return (
    <AuthBackdropLayout johnnyLine={johnnyLine} imageSrc={johnnyImage}>
      <PrivatePageMeta title="Nova senha" />
      {token ? (
        <ResetPasswordForm token={token} />
      ) : (
        <EmptyState
          title="Link inválido"
          description="Abra esta página pelo link enviado ao seu e-mail ou peça um link novo."
          action={<ButtonLink to={ROUTES.forgotPassword}>Pedir novo link</ButtonLink>}
          className="px-0"
        />
      )}
    </AuthBackdropLayout>
  );
};
