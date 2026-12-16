import johnnyImage from '@/assets/johnny.webp';
import { ForgotPasswordForm } from '@/features/auth/forms';
import { AuthBackdropLayout } from '@/shared/components/layout/AuthBackdropLayout';
import { useJohnnyLine } from '@/shared/hooks/useJohnnyLine';

export const ForgotPasswordPage = () => {
  const johnnyLine = useJohnnyLine('forgotPassword');

  return (
    <AuthBackdropLayout johnnyLine={johnnyLine} imageSrc={johnnyImage}>
      <title>Esqueci minha senha · SilverHand</title>
      <ForgotPasswordForm />
    </AuthBackdropLayout>
  );
};
