import { useEffect, useState } from 'react';
import * as adminService from '../../services/adminService';
import StatCard from '../../components/StatCard';
import Loader from '../../components/Loader';

export default function Dashboard() {
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    adminService.getDashboardStats().then((data) => setAnalytics(data.analytics)).finally(() => setLoading(false));
  }, []);

  if (loading) return <Loader />;

  return (
    <div>
      <h1 className="font-display text-2xl mb-6">Platform overview</h1>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
        <StatCard label="Total customers" value={analytics.totalUsers} />
        <StatCard label="Total merchants" value={analytics.totalMerchants} />
        <StatCard label="Total services" value={analytics.totalServices} />
        <StatCard label="Total orders" value={analytics.totalOrders} />
        <StatCard label="Revenue (completed)" value={`$${analytics.totalRevenue.toFixed(2)}`} accent />
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        <div>
          <h2 className="font-medium mb-3">Recent orders</h2>
          <div className="space-y-2">
            {analytics.recentOrders.map((o) => (
              <div key={o._id} className="border border-[var(--color-line)] bg-white rounded-xl p-3 text-sm flex justify-between">
                <span>{o.serviceId?.title} &mdash; {o.customerId?.name}</span>
                <span className="font-medium">${o.amount?.toFixed(2)}</span>
              </div>
            ))}
          </div>
        </div>
        <div>
          <h2 className="font-medium mb-3">Recent users</h2>
          <div className="space-y-2">
            {analytics.recentUsers.map((u) => (
              <div key={u._id} className="border border-[var(--color-line)] bg-white rounded-xl p-3 text-sm flex justify-between">
                <span>{u.name}</span>
                <span className="capitalize text-slate-400">{u.role}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
