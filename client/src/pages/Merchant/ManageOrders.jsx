import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import * as merchantService from '../../services/merchantService';
import Badge from '../../components/Badge';
import Loader from '../../components/Loader';

const nextStatuses = {
  pending: ['confirmed', 'cancelled'],
  confirmed: ['in-progress', 'cancelled'],
  'in-progress': ['completed'],
  completed: [],
  cancelled: [],
};

export default function ManageOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  const load = () => merchantService.getMerchantOrders().then((data) => setOrders(data.orders)).finally(() => setLoading(false));

  useEffect(() => {
    load();
  }, []);

  const handleStatusChange = async (id, status) => {
    try {
      await merchantService.updateOrderStatus(id, status);
      toast.success(`Order marked as ${status}`);
      load();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Could not update order');
    }
  };

  if (loading) return <Loader />;

  return (
    <div>
      <h1 className="font-display text-2xl mb-6">Orders</h1>
      {orders.length === 0 && <p className="text-slate-500">No orders yet.</p>}
      <div className="space-y-3">
        {orders.map((o) => (
          <div key={o._id} className="border border-[var(--color-line)] bg-white rounded-xl p-4">
            <div className="flex justify-between items-start">
              <div>
                <p className="font-medium">{o.serviceId?.title}</p>
                <p className="text-sm text-slate-500">{o.customerId?.name} &middot; {o.customerId?.email}</p>
                <p className="text-sm text-slate-500">{new Date(o.bookingDate).toLocaleString()}</p>
              </div>
              <div className="text-right">
                <Badge status={o.status} />
                <p className="font-display mt-2">${o.amount?.toFixed(2)}</p>
              </div>
            </div>
            {nextStatuses[o.status]?.length > 0 && (
              <div className="flex gap-2 mt-3">
                {nextStatuses[o.status].map((s) => (
                  <button
                    key={s}
                    onClick={() => handleStatusChange(o._id, s)}
                    className="text-xs border border-[var(--color-line)] rounded-full px-3 py-1 font-medium capitalize hover:border-[var(--color-primary)]"
                  >
                    Mark {s}
                  </button>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
