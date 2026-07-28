import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { useCart } from '../../context/CartContext';
import * as orderService from '../../services/orderService';

export default function Checkout() {
  const { item, updateBookingDetails, clearCart } = useCart();
  const navigate = useNavigate();
  const [submitting, setSubmitting] = useState(false);

  if (!item) {
    return (
      <div className="max-w-xl mx-auto px-5 py-24 text-center">
        <p className="text-slate-500 mb-4">Your cart is empty.</p>
        <button onClick={() => navigate('/services')} className="text-[var(--color-primary)] font-medium">
          Browse services &rarr;
        </button>
      </div>
    );
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!item.bookingDate || !item.address) {
      toast.error('Please fill in the booking date and address');
      return;
    }
    setSubmitting(true);
    try {
      const { order } = await orderService.createOrder({
        serviceId: item.service._id,
        bookingDate: item.bookingDate,
        address: item.address,
        notes: item.notes,
      });
      const { url } = await orderService.createCheckoutSession(order._id);
      clearCart();
      // In test mode, url points to Stripe Checkout. Redirect the browser there.
      window.location.href = url;
    } catch (err) {
      toast.error(err.response?.data?.message || 'Something went wrong');
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto px-5 py-12">
      <h1 className="font-display text-3xl mb-8">Checkout</h1>

      <div className="border border-[var(--color-line)] rounded-2xl p-5 mb-8 flex justify-between items-center">
        <div>
          <p className="font-medium">{item.service.title}</p>
          <p className="text-sm text-slate-500">{item.service.duration} minutes</p>
        </div>
        <p className="font-display text-xl">${item.service.price.toFixed(2)}</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="text-sm font-medium block mb-1">Booking date &amp; time</label>
          <input
            type="datetime-local"
            value={item.bookingDate}
            onChange={(e) => updateBookingDetails({ bookingDate: e.target.value })}
            className="w-full border border-[var(--color-line)] rounded-lg px-3 py-2.5"
          />
        </div>
        <div>
          <label className="text-sm font-medium block mb-1">Service address</label>
          <textarea
            value={item.address}
            onChange={(e) => updateBookingDetails({ address: e.target.value })}
            rows={3}
            className="w-full border border-[var(--color-line)] rounded-lg px-3 py-2.5"
            placeholder="Street, city, state, zip"
          />
        </div>
        <div>
          <label className="text-sm font-medium block mb-1">Notes (optional)</label>
          <textarea
            value={item.notes}
            onChange={(e) => updateBookingDetails({ notes: e.target.value })}
            rows={2}
            className="w-full border border-[var(--color-line)] rounded-lg px-3 py-2.5"
          />
        </div>

        <button
          type="submit"
          disabled={submitting}
          className="w-full bg-[var(--color-primary)] text-white rounded-lg py-3 font-medium hover:bg-[var(--color-primary-dark)] transition-colors disabled:opacity-60"
        >
          {submitting ? 'Redirecting to payment...' : `Pay $${item.service.price.toFixed(2)} with Stripe`}
        </button>
      </form>
    </div>
  );
}
