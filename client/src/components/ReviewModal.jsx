import { useState } from 'react';
import toast from 'react-hot-toast';
import * as reviewService from '../services/reviewService';

export default function ReviewModal({ order, onClose, onSubmitted }) {
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await reviewService.createReview({ orderId: order._id, rating, comment });
      toast.success('Review submitted');
      onSubmitted();
      onClose();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Could not submit review');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 px-5" onClick={onClose}>
      <div className="bg-white rounded-2xl p-6 w-full max-w-md" onClick={(e) => e.stopPropagation()}>
        <h2 className="font-display text-xl mb-4">Review {order.serviceId?.title}</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="flex gap-1 text-2xl">
            {[1, 2, 3, 4, 5].map((s) => (
              <button type="button" key={s} onClick={() => setRating(s)} className={s <= rating ? 'text-[var(--color-accent)]' : 'text-slate-300'}>
                &#9733;
              </button>
            ))}
          </div>
          <textarea
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            required
            rows={4}
            placeholder="Share your experience..."
            className="w-full border border-[var(--color-line)] rounded-lg px-3 py-2.5"
          />
          <div className="flex gap-3">
            <button type="button" onClick={onClose} className="flex-1 border border-[var(--color-line)] rounded-lg py-2.5 font-medium">
              Cancel
            </button>
            <button
              type="submit"
              disabled={submitting}
              className="flex-1 bg-[var(--color-primary)] text-white rounded-lg py-2.5 font-medium disabled:opacity-60"
            >
              Submit
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
