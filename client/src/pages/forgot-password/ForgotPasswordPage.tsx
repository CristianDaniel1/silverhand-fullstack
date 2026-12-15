import johnnyImage from '@/assets/johnny.webp';
import { ForgotPasswordForm } from '@/features/auth/forms';

export const ForgotPasswordPage = () => (
  <main className="relative min-h-screen">
    <div className="absolute top-0 right-0 bottom-0 left-0 hidden aspect-video h-full w-full overflow-clip rounded-lg lg:block">
      <img src={johnnyImage} alt="Johnny Silverhand" className="h-full w-full object-cover" />
      <div className="absolute bottom-0 left-0 w-full pt-6 pb-10 text-center text-2xl text-balance text-sky-400">
        <p>Da próxima, tenta anotar a senha, pode ser?</p>
      </div>
    </div>
    <div className="absolute top-0 right-0 max-container flex h-full w-full items-center justify-center">
      <div className="bg-transparent padding-x">
        <ForgotPasswordForm />
      </div>
    </div>
  </main>
);
