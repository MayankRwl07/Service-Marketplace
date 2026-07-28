import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import * as merchantService from '../../services/merchantService';
import Loader from '../../components/Loader';

const categories = ['Home Cleaning', 'Plumbing', 'Electrical', 'Salon & Spa', 'Appliance Repair'];

export default function MerchantProfile() {
  const { register, handleSubmit, reset, formState: { isSubmitting } } = useForm();
  const [loading, setLoading] = useState(true);
  const [exists, setExists] = useState(false);
  const [images, setImages] = useState([]);

  useEffect(() => {
    merchantService
      .getMerchantProfile()
      .then((data) => {
        reset(data.merchant);
        setExists(true);
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [reset]);

  const onSubmit = async (data) => {
    try {
      const formData = new FormData();
      Object.entries(data).forEach(([key, value]) => formData.append(key, value));
      images.forEach((file) => formData.append('images', file));
      await merchantService.upsertMerchantProfile(formData);
      toast.success('Merchant profile saved');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Could not save profile');
    }
  };

  if (loading) return <Loader />;

  return (
    <div>
      <h1 className="font-display text-2xl mb-6">Business profile</h1>
      <form onSubmit={handleSubmit(onSubmit)} className="bg-white border border-[var(--color-line)] rounded-2xl p-6 max-w-xl space-y-4">
        {!exists && (
          <p className="text-sm text-amber-600 bg-amber-50 rounded-lg px-3 py-2">
            You haven&apos;t created a merchant profile yet &mdash; fill this in to start listing services.
          </p>
        )}
        <div>
          <label className="text-sm font-medium block mb-1">Business name</label>
          <input {...register('businessName', { required: true })} className="w-full border border-[var(--color-line)] rounded-lg px-3 py-2.5" />
        </div>
        <div>
          <label className="text-sm font-medium block mb-1">Description</label>
          <textarea {...register('description')} rows={3} className="w-full border border-[var(--color-line)] rounded-lg px-3 py-2.5" />
        </div>
        <div>
          <label className="text-sm font-medium block mb-1">Category</label>
          <select {...register('category', { required: true })} className="w-full border border-[var(--color-line)] rounded-lg px-3 py-2.5">
            {categories.map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="text-sm font-medium block mb-1">City</label>
            <input {...register('city', { required: true })} className="w-full border border-[var(--color-line)] rounded-lg px-3 py-2.5" />
          </div>
          <div>
            <label className="text-sm font-medium block mb-1">State</label>
            <input {...register('state', { required: true })} className="w-full border border-[var(--color-line)] rounded-lg px-3 py-2.5" />
          </div>
        </div>
        <div>
          <label className="text-sm font-medium block mb-1">Address</label>
          <input {...register('address')} className="w-full border border-[var(--color-line)] rounded-lg px-3 py-2.5" />
        </div>
        <div>
          <label className="text-sm font-medium block mb-1">Business images</label>
          <input type="file" multiple accept="image/*" onChange={(e) => setImages(Array.from(e.target.files))} />
        </div>
        <button
          type="submit"
          disabled={isSubmitting}
          className="bg-[var(--color-primary)] text-white rounded-lg px-6 py-2.5 font-medium disabled:opacity-60"
        >
          Save profile
        </button>
      </form>
    </div>
  );
}
