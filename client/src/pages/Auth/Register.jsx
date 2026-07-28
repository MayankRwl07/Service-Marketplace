import { useForm } from 'react-hook-form';
import { Link, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { useAuth } from '../../context/AuthContext';

export default function Register() {
  const { register, handleSubmit, watch, formState: { errors, isSubmitting } } = useForm({
    defaultValues: { role: 'customer' },
  });
  const { register: signUp } = useAuth();
  const navigate = useNavigate();
  const role = watch('role');

  const onSubmit = async (data) => {
    try {
      const user = await signUp(data);
      toast.success('Account created successfully');
      navigate(user.role === 'merchant' ? '/merchant' : '/customer');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Registration failed');
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-5 py-12">
      <div className="w-full max-w-md">
        <h1 className="font-display text-3xl mb-1">Create your account</h1>
        <p className="text-slate-500 mb-8">Join as a customer or list your services as a merchant.</p>

        <div className="grid grid-cols-2 gap-3 mb-6">
          <label
            className={`text-center border rounded-lg py-2.5 cursor-pointer font-medium text-sm ${
              role === 'customer' ? 'border-[var(--color-primary)] bg-blue-50 text-[var(--color-primary)]' : 'border-[var(--color-line)]'
            }`}
          >
            <input type="radio" value="customer" {...register('role')} className="hidden" />
            I&apos;m a Customer
          </label>
          <label
            className={`text-center border rounded-lg py-2.5 cursor-pointer font-medium text-sm ${
              role === 'merchant' ? 'border-[var(--color-primary)] bg-blue-50 text-[var(--color-primary)]' : 'border-[var(--color-line)]'
            }`}
          >
            <input type="radio" value="merchant" {...register('role')} className="hidden" />
            I&apos;m a Merchant
          </label>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <label className="text-sm font-medium block mb-1">Full name</label>
            <input
              {...register('name', { required: 'Name is required' })}
              className="w-full border border-[var(--color-line)] rounded-lg px-3 py-2.5 focus-ring focus-visible:ring-2"
            />
            {errors.name && <p className="text-rose-500 text-xs mt-1">{errors.name.message}</p>}
          </div>

          <div>
            <label className="text-sm font-medium block mb-1">Email</label>
            <input
              type="email"
              {...register('email', { required: 'Email is required' })}
              className="w-full border border-[var(--color-line)] rounded-lg px-3 py-2.5 focus-ring focus-visible:ring-2"
            />
            {errors.email && <p className="text-rose-500 text-xs mt-1">{errors.email.message}</p>}
          </div>

          <div>
            <label className="text-sm font-medium block mb-1">Phone</label>
            <input
              {...register('phone')}
              className="w-full border border-[var(--color-line)] rounded-lg px-3 py-2.5 focus-ring focus-visible:ring-2"
            />
          </div>

          <div>
            <label className="text-sm font-medium block mb-1">Password</label>
            <input
              type="password"
              {...register('password', { required: 'Password is required', minLength: { value: 6, message: 'Minimum 6 characters' } })}
              className="w-full border border-[var(--color-line)] rounded-lg px-3 py-2.5 focus-ring focus-visible:ring-2"
            />
            {errors.password && <p className="text-rose-500 text-xs mt-1">{errors.password.message}</p>}
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-[var(--color-primary)] text-white rounded-lg py-2.5 font-medium hover:bg-[var(--color-primary-dark)] transition-colors disabled:opacity-60"
          >
            {isSubmitting ? 'Creating account...' : 'Create account'}
          </button>
        </form>

        <p className="text-sm text-slate-500 mt-6">
          Already have an account? <Link to="/login" className="text-[var(--color-primary)] font-medium">Log in</Link>
        </p>
      </div>
    </div>
  );
}
