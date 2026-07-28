import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import * as adminService from '../../services/adminService';
import Loader from '../../components/Loader';

export default function ManageMerchants() {
  const [merchants, setMerchants] = useState([]);
  const [loading, setLoading] = useState(true);

  const load = () => adminService.getAllMerchants().then((data) => setMerchants(data.merchants)).finally(() => setLoading(false));

  useEffect(() => {
    load();
  }, []);

  const toggleApproval = async (id, current) => {
    try {
      await adminService.approveMerchant(id, !current);
      toast.success(!current ? 'Merchant approved' : 'Merchant approval revoked');
      load();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Could not update merchant');
    }
  };

  if (loading) return <Loader />;

  return (
    <div>
      <h1 className="font-display text-2xl mb-6">Merchants</h1>
      <div className="grid sm:grid-cols-2 gap-4">
        {merchants.map((m) => (
          <div key={m._id} className="border border-[var(--color-line)] bg-white rounded-xl p-4">
            <div className="flex justify-between items-start mb-1">
              <p className="font-medium">{m.businessName}</p>
              <span className={`text-xs px-2 py-0.5 rounded-full ${m.isApproved ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'}`}>
                {m.isApproved ? 'Approved' : 'Pending'}
              </span>
            </div>
            <p className="text-sm text-slate-500 mb-1">{m.userId?.name} &middot; {m.userId?.email}</p>
            <p className="text-sm text-slate-500 mb-3">{m.category} &middot; {m.city}, {m.state}</p>
            <button
              onClick={() => toggleApproval(m._id, m.isApproved)}
              className="text-sm font-medium text-[var(--color-primary)]"
            >
              {m.isApproved ? 'Revoke approval' : 'Approve merchant'}
            </button>
          </div>
        ))}
        {merchants.length === 0 && <p className="text-slate-500">No merchants registered yet.</p>}
      </div>
    </div>
  );
}
