import { Link } from 'react-router';
import loginImage from '@/assets/rock-in.webp';
import { AuthSplitLayout } from '@/shared/components/layout/AuthSplitLayout';
import { Button } from '@/shared/components/ui/Button';
import { Input } from '@/shared/components/ui/Input';
import { PasswordInput } from '@/shared/components/ui/PasswordInput';
import { useJohnnyLine } from '@/shared/hooks/useJohnnyLine';

/** Development-only preview of the account pages layout (/dev/ui/auth). */
const DevAuthPreviewPage = () => {
  const johnnyLine = useJohnnyLine('login');

  return (
    <AuthSplitLayout johnnyLine={johnnyLine} imageSrc={loginImage} imageAlt="Guitarrista no palco">
      <h1 className="font-display text-display">Entrar</h1>
      <p className="pt-2 pb-8 text-smoke">Acesse sua conta para finalizar a compra.</p>
      <form className="flex flex-col gap-5" onSubmit={(event) => event.preventDefault()}>
        <Input id="preview-email" label="E-mail" type="email" autoComplete="email" />
        <PasswordInput id="preview-password" label="Senha" autoComplete="current-password" />
        <Button type="submit" size="lg">
          Entrar
        </Button>
      </form>
      <p className="pt-6 text-sm text-smoke">
        Ainda não tem conta?{' '}
        <Link to="/dev/ui" className="font-semibold text-ember-deep underline">
          Voltar ao /dev/ui
        </Link>
      </p>
    </AuthSplitLayout>
  );
};

export default DevAuthPreviewPage;
