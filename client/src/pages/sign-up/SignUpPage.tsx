import signUpImage from '@/assets/rock-concert.webp';
import { RegisterForm } from '@/features/auth/forms';
import { AuthBackdropLayout } from '@/shared/components/layout/AuthBackdropLayout';
import { useJohnnyLine } from '@/shared/hooks/useJohnnyLine';

export const SignUpPage = () => {
  const johnnyLine = useJohnnyLine('signup');

  return (
    <AuthBackdropLayout johnnyLine={johnnyLine} imageSrc={signUpImage}>
      <title>Criar conta · SilverHand</title>
      <RegisterForm />
    </AuthBackdropLayout>
  );
};
