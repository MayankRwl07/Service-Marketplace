import { NavLink, Outlet } from 'react-router-dom';

// Shared shell for Merchant, Customer, and Admin dashboards.
// `links` is an array of { to, label } tailored to the active role.
export default function DashboardLayout({ title, links }) {
  return (
    <div className="max-w-6xl mx-auto px-5 py-10 grid md:grid-cols-[220px_1fr] gap-8">
      <aside className="space-y-1">
        <h2 className="font-display text-xl mb-4">{title}</h2>
        {links.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            end={link.end}
            className={({ isActive }) =>
              `block px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                isActive ? 'bg-[var(--color-primary)] text-white' : 'text-slate-600 hover:bg-slate-100'
              }`
            }
          >
            {link.label}
          </NavLink>
        ))}
      </aside>
      <div>
        <Outlet />
      </div>
    </div>
  );
}
