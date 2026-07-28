import { useForm } from 'react-hook-form';
import { useParams, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import * as authService from '../../services/authService';

export default function ResetPassword() {
  const { token } = useParams();
  const navigate = useNavigate();
  const { register, handleSubmit, formState: { isSubmitting } } = useForm();

  const onSubmit = async ({ password }) => {
    try {
      const { message } = await authService.resetPassword(token, password);
      toast.success(message);
      navigate('/login');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Reset failed');
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-5">
      <div className="w-full max-w-md">
        <h1 className="font-display text-3xl mb-1">Set a new password</h1>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 mt-8">
          <input
            type="password"
            placeholder="New password"
            {...register('password', { required: true, minLength: 6 })}
            className="w-full border border-[var(--color-line)] rounded-lg px-3 py-2.5 focus-ring focus-visible:ring-2"
          />
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-[var(--color-primary)] text-white rounded-lg py-2.5 font-medium hover:bg-[var(--color-primary-dark)] transition-colors"
          >
            Reset password
          </button>
        </form>
      </div>
    </div>
  );
}
