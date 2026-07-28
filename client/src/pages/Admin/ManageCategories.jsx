import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import * as adminService from '../../services/adminService';
import Loader from '../../components/Loader';

export default function ManageCategories() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const { register, handleSubmit, reset, formState: { isSubmitting } } = useForm();

  const load = () => adminService.getCategories().then((data) => setCategories(data.categories)).finally(() => setLoading(false));

  useEffect(() => {
    load();
  }, []);

  const onSubmit = async (data) => {
    try {
      await adminService.createCategory(data);
      toast.success('Category added');
      reset();
      load();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Could not add category');
    }
  };

  const handleDelete = async (id) => {
    try {
      await adminService.deleteCategory(id);
      toast.success('Category removed');
      load();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Could not delete category');
    }
  };

  if (loading) return <Loader />;

  return (
    <div>
      <h1 className="font-display text-2xl mb-6">Categories</h1>

      <form onSubmit={handleSubmit(onSubmit)} className="flex gap-3 mb-8 max-w-md">
        <input placeholder="Category name" {...register('name', { required: true })} className="flex-1 border border-[var(--color-line)] rounded-lg px-3 py-2.5" />
        <button type="submit" disabled={isSubmitting} className="bg-[var(--color-primary)] text-white px-4 rounded-lg font-medium">Add</button>
      </form>

      <div className="grid sm:grid-cols-3 gap-3">
        {categories.map((c) => (
          <div key={c._id} className="border border-[var(--color-line)] bg-white rounded-xl p-4 flex justify-between items-center">
            <span>{c.name}</span>
            <button onClick={() => handleDelete(c._id)} className="text-rose-500 text-sm font-medium">Delete</button>
          </div>
        ))}
      </div>
    </div>
  );
}
