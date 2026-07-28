import { Link } from 'react-router-dom';

export default function CheckoutSuccess() {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center text-center px-5">
      <div className="h-16 w-16 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600 text-3xl mb-5">&#10003;</div>
      <h1 className="font-display text-3xl mb-3">Payment successful</h1>
      <p className="text-slate-500 mb-6 max-w-md">
        Your booking is confirmed. We&apos;ve sent a receipt to your email, and the merchant has been notified.
      </p>
      <Link to="/customer/orders" className="bg-[var(--color-primary)] text-white px-6 py-2.5 rounded-full font-medium">
        View my orders
      </Link>
    </div>
  );
}
