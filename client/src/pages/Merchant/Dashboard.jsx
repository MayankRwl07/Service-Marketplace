import { useEffect, useState } from 'react';
import * as merchantService from '../../services/merchantService';
import StatCard from '../../components/StatCard';
import Loader from '../../components/Loader';

export default function Dashboard() {
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    merchantService.getMerchantAnalytics().then((data) => setAnalytics(data.analytics)).finally(() => setLoading(false));
  }, []);

  if (loading) return <Loader />;
  if (!analytics) return <p className="text-slate-500">Create your merchant profile to see analytics.</p>;

  return (
    <div>
      <h1 className="font-display text-2xl mb-6">Dashboard</h1>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <StatCard label="Total services" value={analytics.totalServices} />
        <StatCard label="Total orders" value={analytics.totalOrders} />
        <StatCard label="Revenue (completed)" value={`$${analytics.totalRevenue.toFixed(2)}`} accent />
        <StatCard label="Average rating" value={analytics.rating?.toFixed(1) || 'New'} />
      </div>

      <h2 className="font-medium mb-3">Order status breakdown</h2>
      <div className="grid sm:grid-cols-3 gap-3">
        {analytics.statusBreakdown.map((s) => (
          <div key={s._id} className="border border-[var(--color-line)] bg-white rounded-xl p-4 flex justify-between capitalize">
            <span>{s._id}</span>
            <span className="font-semibold">{s.count}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
