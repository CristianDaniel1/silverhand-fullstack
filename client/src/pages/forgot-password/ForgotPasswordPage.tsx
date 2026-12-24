import johnnyImage from '@/assets/johnny.webp';
import { ForgotPasswordForm } from '@/features/auth/forms';
import { AuthBackdropLayout } from '@/shared/components/layout/AuthBackdropLayout';
import { PrivatePageMeta } from '@/shared/components/seo/PrivatePageMeta';
import { useJohnnyLine } from '@/shared/hooks/useJohnnyLine';

export const ForgotPasswordPage = () => {
  const johnnyLine = useJohnnyLine('forgotPassword');

  return (
    <AuthBackdropLayout johnnyLine={johnnyLine} imageSrc={johnnyImage}>
      <PrivatePageMeta title="Esqueci minha senha" />
      <ForgotPasswordForm />
    </AuthBackdropLayout>
  );
};
