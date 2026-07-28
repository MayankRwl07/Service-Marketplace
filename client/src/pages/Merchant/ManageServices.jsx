import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import * as serviceService from '../../services/serviceService';
import * as merchantService from '../../services/merchantService';
import Loader from '../../components/Loader';

const categories = ['Home Cleaning', 'Plumbing', 'Electrical', 'Salon & Spa', 'Appliance Repair'];

export default function ManageServices() {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(null); // service being edited, or 'new'
  const [images, setImages] = useState([]);
  const { register, handleSubmit, reset, formState: { isSubmitting } } = useForm();

  const load = () => {
    setLoading(true);
    merchantService.getMerchantServices().then((data) => setServices(data.services)).finally(() => setLoading(false));
  };

  useEffect(() => {
    load();
  }, []);

  const startEdit = (service) => {
    setEditing(service || 'new');
    reset(
      service
        ? { title: service.title, description: service.description, price: service.price, duration: service.duration, category: service.category }
        : { title: '', description: '', price: '', duration: '', category: categories[0] }
    );
    setImages([]);
  };

  const onSubmit = async (data) => {
    try {
      const formData = new FormData();
      Object.entries(data).forEach(([key, value]) => formData.append(key, value));
      images.forEach((file) => formData.append('images', file));

      if (editing === 'new') {
        await serviceService.createService(formData);
        toast.success('Service created');
      } else {
        await serviceService.updateService(editing._id, formData);
        toast.success('Service updated');
      }
      setEditing(null);
      load();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Could not save service');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this service?')) return;
    try {
      await serviceService.deleteService(id);
      toast.success('Service deleted');
      load();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Could not delete service');
    }
  };

  if (loading) return <Loader />;

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="font-display text-2xl">My services</h1>
        <button onClick={() => startEdit(null)} className="bg-[var(--color-primary)] text-white px-4 py-2 rounded-lg font-medium text-sm">
          + Add service
        </button>
      </div>

      {editing && (
        <form onSubmit={handleSubmit(onSubmit)} className="bg-white border border-[var(--color-line)] rounded-2xl p-6 mb-8 space-y-4 max-w-xl">
          <h2 className="font-medium">{editing === 'new' ? 'New service' : `Editing: ${editing.title}`}</h2>
          <input placeholder="Title" {...register('title', { required: true })} className="w-full border border-[var(--color-line)] rounded-lg px-3 py-2.5" />
          <textarea placeholder="Description" rows={3} {...register('description', { required: true })} className="w-full border border-[var(--color-line)] rounded-lg px-3 py-2.5" />
          <div className="grid grid-cols-2 gap-4">
            <input type="number" step="0.01" placeholder="Price ($)" {...register('price', { required: true, min: 0 })} className="w-full border border-[var(--color-line)] rounded-lg px-3 py-2.5" />
            <input type="number" placeholder="Duration (min)" {...register('duration', { required: true, min: 1 })} className="w-full border border-[var(--color-line)] rounded-lg px-3 py-2.5" />
          </div>
          <select {...register('category', { required: true })} className="w-full border border-[var(--color-line)] rounded-lg px-3 py-2.5">
            {categories.map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
          <input type="file" multiple accept="image/*" onChange={(e) => setImages(Array.from(e.target.files))} />
          <div className="flex gap-3">
            <button type="button" onClick={() => setEditing(null)} className="flex-1 border border-[var(--color-line)] rounded-lg py-2.5 font-medium">Cancel</button>
            <button type="submit" disabled={isSubmitting} className="flex-1 bg-[var(--color-primary)] text-white rounded-lg py-2.5 font-medium disabled:opacity-60">
              Save
            </button>
          </div>
        </form>
      )}

      <div className="grid sm:grid-cols-2 gap-4">
        {services.map((s) => (
          <div key={s._id} className="border border-[var(--color-line)] bg-white rounded-xl p-4">
            <div className="flex justify-between items-start mb-2">
              <p className="font-medium">{s.title}</p>
              <span className={`text-xs px-2 py-0.5 rounded-full ${s.isAvailable ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-100 text-slate-500'}`}>
                {s.isAvailable ? 'Active' : 'Inactive'}
              </span>
            </div>
            <p className="text-sm text-slate-500 mb-3">${s.price.toFixed(2)} &middot; {s.duration} min &middot; {s.category}</p>
            <div className="flex gap-3 text-sm font-medium">
              <button onClick={() => startEdit(s)} className="text-[var(--color-primary)]">Edit</button>
              <button onClick={() => handleDelete(s._id)} className="text-rose-500">Delete</button>
            </div>
          </div>
        ))}
        {services.length === 0 && <p className="text-slate-500">No services yet &mdash; add your first one.</p>}
      </div>
    </div>
  );
}
