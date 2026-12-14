import loginImg from '../assets/rock-in.webp';
import { LoginForm } from '../components/forms/LoginForm.tsx';

const Login = () => (
  <main className="relative overflow-x-clip lg:pt-12">
    <section className="padding-y max-container grid grid-cols-1 lg:grid-cols-2">
      <div className="hidden aspect-video h-[46rem] w-full overflow-clip rounded-lg bg-slate-50 lg:flex">
        <img
          src={loginImg}
          alt="Guitarrista emocionado"
          loading="lazy"
          className="aspect-video w-full animate-opacity object-cover brightness-75"
        />
      </div>
      <div className="max-container md:padding-x flex items-center py-6">
        <LoginForm />
      </div>
    </section>
  </main>
);

export default Login;
