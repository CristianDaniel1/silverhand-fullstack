import loginImage from '@/assets/rock-in.webp';
import { LoginForm } from '@/features/auth/forms';
import { AuthSplitLayout } from '@/shared/components/layout/AuthSplitLayout';
import { PrivatePageMeta } from '@/shared/components/seo/PrivatePageMeta';
import { useJohnnyLine } from '@/shared/hooks/useJohnnyLine';

export const LoginPage = () => {
  const johnnyLine = useJohnnyLine('login');

  return (
    <AuthSplitLayout johnnyLine={johnnyLine} imageSrc={loginImage} imageAlt="Guitarrista no palco">
      <PrivatePageMeta title="Entrar" />
      <LoginForm />
    </AuthSplitLayout>
  );
};
