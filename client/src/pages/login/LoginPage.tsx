import loginImage from '@/assets/rock-in.webp';
import { LoginForm } from '@/features/auth/forms';
import { AuthSplitLayout } from '@/shared/components/layout/AuthSplitLayout';
import { useJohnnyLine } from '@/shared/hooks/useJohnnyLine';

export const LoginPage = () => {
  const johnnyLine = useJohnnyLine('login');

  return (
    <AuthSplitLayout johnnyLine={johnnyLine} imageSrc={loginImage} imageAlt="Guitarrista no palco">
      <title>Entrar · SilverHand</title>
      <LoginForm />
    </AuthSplitLayout>
  );
};
