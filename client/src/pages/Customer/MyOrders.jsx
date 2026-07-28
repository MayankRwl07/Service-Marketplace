import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import * as orderService from '../../services/orderService';
import Badge from '../../components/Badge';
import Loader from '../../components/Loader';
import ReviewModal from '../../components/ReviewModal';

export default function MyOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [reviewOrder, setReviewOrder] = useState(null);

  const load = () => orderService.getMyOrders().then((data) => setOrders(data.orders)).finally(() => setLoading(false));

  useEffect(() => {
    load();
  }, []);

  const handleCancel = async (id) => {
    try {
      await orderService.cancelOrder(id);
      toast.success('Order cancelled');
      load();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Could not cancel order');
    }
  };

  if (loading) return <Loader />;

  return (
    <div>
      <h1 className="font-display text-2xl mb-6">My orders</h1>
      {orders.length === 0 && <p className="text-slate-500">You haven&apos;t booked any services yet.</p>}
      <div className="space-y-3">
        {orders.map((o) => (
          <div key={o._id} className="border border-[var(--color-line)] rounded-xl p-4 bg-white">
            <div className="flex justify-between items-start">
              <div>
                <p className="font-medium">{o.serviceId?.title}</p>
                <p className="text-sm text-slate-500">{o.merchantId?.businessName}</p>
                <p className="text-sm text-slate-500">{new Date(o.bookingDate).toLocaleString()}</p>
              </div>
              <div className="text-right">
                <Badge status={o.status} />
                <p className="font-display mt-2">${o.amount?.toFixed(2)}</p>
              </div>
            </div>
            <div className="flex gap-3 mt-3">
              {['pending', 'confirmed'].includes(o.status) && (
                <button onClick={() => handleCancel(o._id)} className="text-xs text-rose-500 font-medium">
                  Cancel booking
                </button>
              )}
              {o.status === 'completed' && (
                <button onClick={() => setReviewOrder(o)} className="text-xs text-[var(--color-primary)] font-medium">
                  Leave a review
                </button>
              )}
            </div>
          </div>
        ))}
      </div>

      {reviewOrder && (
        <ReviewModal order={reviewOrder} onClose={() => setReviewOrder(null)} onSubmitted={load} />
      )}
    </div>
  );
}
