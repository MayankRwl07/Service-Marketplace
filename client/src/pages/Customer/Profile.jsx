import { useAuth } from '../../context/AuthContext';

export default function Profile() {
  const { user } = useAuth();

  return (
    <div>
      <h1 className="font-display text-2xl mb-6">My profile</h1>
      <div className="bg-white border border-[var(--color-line)] rounded-2xl p-6 max-w-lg space-y-4">
        <div>
          <p className="text-xs text-slate-400 uppercase tracking-wide">Name</p>
          <p className="font-medium">{user?.name}</p>
        </div>
        <div>
          <p className="text-xs text-slate-400 uppercase tracking-wide">Email</p>
          <p className="font-medium">{user?.email}</p>
        </div>
        <div>
          <p className="text-xs text-slate-400 uppercase tracking-wide">Role</p>
          <p className="font-medium capitalize">{user?.role}</p>
        </div>
      </div>
    </div>
  );
}
