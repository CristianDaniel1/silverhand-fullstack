import { Link, useSearchParams } from 'react-router';
import { ResetPasswordForm } from '@/features/auth/forms';

/** Opened from the e-mailed link, which carries the reset token (?token=). */
export const ResetPasswordPage = () => {
  const [searchParams] = useSearchParams();
  const token = searchParams.get('token');

  if (!token) {
    return (
      <main className="bg-slate-50 pt-8 sm:pt-12">
        <div className="max-container-3 flex min-h-screen flex-col items-center gap-6 bg-white padding-x padding-y lg:max-container-2">
          <h2 className="text-center font-merry text-3xl">Link de redefinição inválido</h2>
          <p className="text-center">
            Abra esta página pelo link enviado ao seu e-mail ou peça um novo link.
          </p>
          <Link to="/esqueci-minha-senha" className="font-semibold text-primary">
            Pedir novo link
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="bg-slate-50 pt-8 sm:pt-12">
      <div className="max-container-3 flex min-h-screen justify-center gap-14 bg-white padding-x padding-y lg:max-container-2">
        <div>
          <ResetPasswordForm token={token} />
        </div>
      </div>
    </main>
  );
};
