import { useEffect, useState } from 'react';
import * as adminService from '../../services/adminService';
import Badge from '../../components/Badge';
import Loader from '../../components/Loader';

export default function ManageOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    adminService.getAllOrders().then((data) => setOrders(data.orders)).finally(() => setLoading(false));
  }, []);

  if (loading) return <Loader />;

  return (
    <div>
      <h1 className="font-display text-2xl mb-6">All orders</h1>
      <div className="bg-white border border-[var(--color-line)] rounded-2xl overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-slate-50 text-left text-slate-500">
            <tr>
              <th className="px-4 py-3">Service</th>
              <th className="px-4 py-3">Customer</th>
              <th className="px-4 py-3">Merchant</th>
              <th className="px-4 py-3">Amount</th>
              <th className="px-4 py-3">Status</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((o) => (
              <tr key={o._id} className="border-t border-[var(--color-line)]">
                <td className="px-4 py-3">{o.serviceId?.title}</td>
                <td className="px-4 py-3">{o.customerId?.name}</td>
                <td className="px-4 py-3">{o.merchantId?.businessName}</td>
                <td className="px-4 py-3">${o.amount?.toFixed(2)}</td>
                <td className="px-4 py-3"><Badge status={o.status} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
