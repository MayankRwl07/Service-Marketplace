import { Link, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);

  const handleLogout = async () => {
    await logout();
    navigate('/');
  };

  const dashboardPath =
    user?.role === 'admin' ? '/admin' : user?.role === 'merchant' ? '/merchant' : '/customer';

  return (
    <header className="sticky top-0 z-40 bg-white/90 backdrop-blur border-b border-[var(--color-line)]">
      <nav className="max-w-6xl mx-auto flex items-center justify-between px-5 py-4">
        <Link to="/" className="font-display text-xl font-semibold tracking-tight text-[var(--color-ink)]">
          Service<span className="text-[var(--color-primary)]">Hub</span>
        </Link>

        <div className="hidden md:flex items-center gap-8 text-sm font-medium">
          <Link to="/services" className="hover:text-[var(--color-primary)] transition-colors">Browse services</Link>
          <Link to="/about" className="hover:text-[var(--color-primary)] transition-colors">About</Link>
          {user ? (
            <>
              <Link to={dashboardPath} className="hover:text-[var(--color-primary)] transition-colors">Dashboard</Link>
              <button onClick={handleLogout} className="text-[var(--color-accent)] hover:opacity-80">Log out</button>
            </>
          ) : (
            <>
              <Link to="/login" className="hover:text-[var(--color-primary)] transition-colors">Log in</Link>
              <Link
                to="/register"
                className="bg-[var(--color-primary)] text-white px-4 py-2 rounded-full hover:bg-[var(--color-primary-dark)] transition-colors"
              >
                Get started
              </Link>
            </>
          )}
        </div>

        <button className="md:hidden" onClick={() => setOpen(!open)} aria-label="Toggle menu">
          {open ? <span className="text-2xl leading-none">&times;</span> : <span className="text-2xl leading-none">&#9776;</span>}
        </button>
      </nav>

      {open && (
        <div className="md:hidden px-5 pb-4 flex flex-col gap-3 text-sm font-medium border-t border-[var(--color-line)]">
          <Link to="/services" onClick={() => setOpen(false)}>Browse services</Link>
          <Link to="/about" onClick={() => setOpen(false)}>About</Link>
          {user ? (
            <>
              <Link to={dashboardPath} onClick={() => setOpen(false)}>Dashboard</Link>
              <button onClick={handleLogout} className="text-left text-[var(--color-accent)]">Log out</button>
            </>
          ) : (
            <>
              <Link to="/login" onClick={() => setOpen(false)}>Log in</Link>
              <Link to="/register" onClick={() => setOpen(false)}>Get started</Link>
            </>
          )}
        </div>
      )}
    </header>
  );
}
