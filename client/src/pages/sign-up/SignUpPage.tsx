import signUpImage from '@/assets/rock-concert.webp';
import { RegisterForm } from '@/features/auth/forms';
import { AuthBackdropLayout } from '@/shared/components/layout/AuthBackdropLayout';
import { PrivatePageMeta } from '@/shared/components/seo/PrivatePageMeta';
import { useJohnnyLine } from '@/shared/hooks/useJohnnyLine';

export const SignUpPage = () => {
  const johnnyLine = useJohnnyLine('signup');

  return (
    <AuthBackdropLayout johnnyLine={johnnyLine} imageSrc={signUpImage}>
      <PrivatePageMeta title="Criar conta" />
      <RegisterForm />
    </AuthBackdropLayout>
  );
};
