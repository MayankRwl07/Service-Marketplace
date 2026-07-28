const mongoose = require('mongoose');

const paymentSchema = new mongoose.Schema(
  {
    orderId: { type: mongoose.Schema.Types.ObjectId, ref: 'Order', required: true },
    stripeSessionId: { type: String, required: true },
    stripePaymentIntentId: { type: String, default: '' },
    status: { type: String, enum: ['pending', 'paid', 'failed', 'refunded'], default: 'pending' },
    amount: { type: Number, required: true },
    currency: { type: String, default: 'usd' },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Payment', paymentSchema);
