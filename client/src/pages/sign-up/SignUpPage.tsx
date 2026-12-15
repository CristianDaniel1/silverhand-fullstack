import signUpImage from '@/assets/rock-concert.webp';
import { RegisterForm } from '@/features/auth/forms';

export const SignUpPage = () => (
  <main className="relative overflow-x-clip lg:pt-12">
    <section className="max-container flex justify-center padding-y">
      <div className="max-container flex items-center py-6 md:padding-x">
        <div className="fixed top-0 left-0 z-[-1] hidden h-full w-full overflow-clip lg:block">
          <img src={signUpImage} alt="Festa de rock" className="h-full w-full object-cover" />
        </div>
        <RegisterForm />
      </div>
    </section>
  </main>
);
