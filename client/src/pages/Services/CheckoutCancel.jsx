import { Link } from 'react-router-dom';

export default function CheckoutCancel() {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center text-center px-5">
      <div className="h-16 w-16 rounded-full bg-rose-100 flex items-center justify-center text-rose-600 text-3xl mb-5">&times;</div>
      <h1 className="font-display text-3xl mb-3">Payment cancelled</h1>
      <p className="text-slate-500 mb-6 max-w-md">No charge was made. You can try again anytime from your orders.</p>
      <Link to="/services" className="bg-[var(--color-primary)] text-white px-6 py-2.5 rounded-full font-medium">
        Browse services
      </Link>
    </div>
  );
}
