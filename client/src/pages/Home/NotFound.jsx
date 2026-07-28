import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center text-center px-5">
      <p className="font-display text-7xl text-[var(--color-primary)] mb-2">404</p>
      <h1 className="font-display text-2xl mb-3">Page not found</h1>
      <p className="text-slate-500 mb-6">The page you&apos;re looking for doesn&apos;t exist or has moved.</p>
      <Link to="/" className="bg-[var(--color-primary)] text-white px-6 py-2.5 rounded-full font-medium">
        Back to home
      </Link>
    </div>
  );
}
