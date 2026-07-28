import { useEffect, useState } from 'react';
import * as orderService from '../../services/orderService';
import { useAuth } from '../../context/AuthContext';
import Badge from '../../components/Badge';
import Loader from '../../components/Loader';

export default function Overview() {
  const { user } = useAuth();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    orderService.getMyOrders().then((data) => setOrders(data.orders)).finally(() => setLoading(false));
  }, []);

  if (loading) return <Loader />;

  const upcoming = orders.filter((o) => ['pending', 'confirmed', 'in-progress'].includes(o.status));

  return (
    <div>
      <h1 className="font-display text-2xl mb-1">Welcome back, {user?.name?.split(' ')[0]}</h1>
      <p className="text-slate-500 mb-8">Here&apos;s what&apos;s coming up.</p>

      <h2 className="font-medium mb-3">Upcoming bookings ({upcoming.length})</h2>
      {upcoming.length === 0 && <p className="text-sm text-slate-500 mb-8">No upcoming bookings.</p>}
      <div className="space-y-3">
        {upcoming.map((o) => (
          <div key={o._id} className="border border-[var(--color-line)] rounded-xl p-4 flex justify-between items-center bg-white">
            <div>
              <p className="font-medium">{o.serviceId?.title}</p>
              <p className="text-sm text-slate-500">{new Date(o.bookingDate).toLocaleString()}</p>
            </div>
            <Badge status={o.status} />
          </div>
        ))}
      </div>
    </div>
  );
}
