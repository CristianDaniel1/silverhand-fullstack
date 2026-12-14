import signUpImg from '../assets/rock-concert.webp';
import { RegisterForm } from '../components/forms/RegisterForm.tsx';

const SignUp = () => (
  <main className="relative overflow-x-clip lg:pt-12">
    <section className="padding-y max-container flex justify-center">
      <div className="max-container md:padding-x flex items-center py-6">
        <div className="fixed left-0 top-0 z-[-1] hidden h-full w-full overflow-clip lg:block">
          <img src={signUpImg} alt="Festa de rock" className="h-full w-full object-cover" />
        </div>
        <RegisterForm />
      </div>
    </section>
  </main>
);

export default SignUp;
