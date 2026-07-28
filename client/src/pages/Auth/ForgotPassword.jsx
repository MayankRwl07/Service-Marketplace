import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import * as authService from '../../services/authService';

export default function ForgotPassword() {
  const { register, handleSubmit, formState: { isSubmitting } } = useForm();

  const onSubmit = async ({ email }) => {
    try {
      const { message } = await authService.forgotPassword(email);
      toast.success(message);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Something went wrong');
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-5">
      <div className="w-full max-w-md">
        <h1 className="font-display text-3xl mb-1">Reset your password</h1>
        <p className="text-slate-500 mb-8">We&apos;ll email you a link to reset it.</p>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <input
            type="email"
            placeholder="you@example.com"
            {...register('email', { required: true })}
            className="w-full border border-[var(--color-line)] rounded-lg px-3 py-2.5 focus-ring focus-visible:ring-2"
          />
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-[var(--color-primary)] text-white rounded-lg py-2.5 font-medium hover:bg-[var(--color-primary-dark)] transition-colors"
          >
            Send reset link
          </button>
        </form>
      </div>
    </div>
  );
}
