import { useForm } from 'react-hook-form';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import toast from 'react-hot-toast';
import { useAuth } from '../../context/AuthContext';

export default function Login() {
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm();
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const onSubmit = async (data) => {
    try {
      const user = await login(data);
      toast.success(`Welcome back, ${user.name.split(' ')[0]}`);
      const redirectTo = location.state?.from || (user.role === 'admin' ? '/admin' : user.role === 'merchant' ? '/merchant' : '/customer');
      navigate(redirectTo, { replace: true });
    } catch (err) {
      toast.error(err.response?.data?.message || 'Login failed');
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-5">
      <div className="w-full max-w-md">
        <h1 className="font-display text-3xl mb-1">Welcome back</h1>
        <p className="text-slate-500 mb-8">Log in to manage your bookings.</p>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <label className="text-sm font-medium block mb-1">Email</label>
            <input
              type="email"
              {...register('email', { required: 'Email is required' })}
              className="w-full border border-[var(--color-line)] rounded-lg px-3 py-2.5 focus-ring focus-visible:ring-2"
              placeholder="you@example.com"
            />
            {errors.email && <p className="text-rose-500 text-xs mt-1">{errors.email.message}</p>}
          </div>

          <div>
            <label className="text-sm font-medium block mb-1">Password</label>
            <input
              type="password"
              {...register('password', { required: 'Password is required' })}
              className="w-full border border-[var(--color-line)] rounded-lg px-3 py-2.5 focus-ring focus-visible:ring-2"
              placeholder="••••••••"
            />
            {errors.password && <p className="text-rose-500 text-xs mt-1">{errors.password.message}</p>}
          </div>

          <div className="text-right">
            <Link to="/forgot-password" className="text-sm text-[var(--color-primary)]">Forgot password?</Link>
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-[var(--color-primary)] text-white rounded-lg py-2.5 font-medium hover:bg-[var(--color-primary-dark)] transition-colors disabled:opacity-60"
          >
            {isSubmitting ? 'Logging in...' : 'Log in'}
          </button>
        </form>

        <p className="text-sm text-slate-500 mt-6">
          Don&apos;t have an account? <Link to="/register" className="text-[var(--color-primary)] font-medium">Sign up</Link>
        </p>
      </div>
    </div>
  );
}
