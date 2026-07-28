import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import * as serviceService from '../../services/serviceService';
import * as reviewService from '../../services/reviewService';
import Loader from '../../components/Loader';
import Rating from '../../components/Rating';
import { useAuth } from '../../context/AuthContext';
import { useCart } from '../../context/CartContext';

export default function ServiceDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { setCartItem } = useCart();
  const [service, setService] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([serviceService.getServiceById(id), reviewService.getServiceReviews(id)])
      .then(([serviceData, reviewData]) => {
        setService(serviceData.service);
        setReviews(reviewData.reviews);
      })
      .catch(() => toast.error('Service not found'))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <Loader full />;
  if (!service) return <p className="text-center py-20">Service not found.</p>;

  const handleBook = () => {
    if (!user) return navigate('/login', { state: { from: `/services/${id}` } });
    if (user.role !== 'customer') return toast.error('Only customers can book services');
    setCartItem(service);
    navigate('/checkout');
  };

  return (
    <div className="max-w-5xl mx-auto px-5 py-12 grid md:grid-cols-[1.4fr_1fr] gap-10">
      <div>
        <div className="h-72 bg-slate-100 rounded-2xl overflow-hidden mb-6">
          {service.images?.[0]?.url ? (
            <img src={service.images[0].url} alt={service.title} className="w-full h-full object-cover" />
          ) : (
            <div className="h-full flex items-center justify-center text-slate-400">No image</div>
          )}
        </div>

        <span className="text-xs uppercase tracking-wide text-[var(--color-primary)] font-semibold">
          {service.category}
        </span>
        <h1 className="font-display text-3xl mt-2 mb-2">{service.title}</h1>
        <Rating value={service.rating} count={service.numReviews} />
        <p className="text-slate-600 leading-relaxed mt-4">{service.description}</p>

        <div className="mt-10">
          <h2 className="font-display text-xl mb-4">Reviews ({reviews.length})</h2>
          {reviews.length === 0 && <p className="text-slate-500 text-sm">No reviews yet.</p>}
          <div className="space-y-4">
            {reviews.map((r) => (
              <div key={r._id} className="border border-[var(--color-line)] rounded-xl p-4">
                <div className="flex items-center justify-between mb-1">
                  <span className="font-medium text-sm">{r.customerId?.name || 'Customer'}</span>
                  <Rating value={r.rating} />
                </div>
                <p className="text-sm text-slate-600">{r.comment}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <aside className="h-fit border border-[var(--color-line)] rounded-2xl p-6 sticky top-24">
        <p className="text-3xl font-display mb-1">${service.price?.toFixed(2)}</p>
        <p className="text-sm text-slate-500 mb-6">{service.duration} minutes &middot; by {service.merchantId?.businessName}</p>
        <button
          onClick={handleBook}
          disabled={!service.isAvailable}
          className="w-full bg-[var(--color-primary)] text-white rounded-lg py-3 font-medium hover:bg-[var(--color-primary-dark)] transition-colors disabled:opacity-50"
        >
          {service.isAvailable ? 'Book this service' : 'Currently unavailable'}
        </button>
        <p className="text-xs text-slate-400 mt-4">{service.merchantId?.city}, {service.merchantId?.state}</p>
      </aside>
    </div>
  );
}
