const asyncHandler = require('express-async-handler');
const stripe = require('../config/stripe');
const Order = require('../models/Order');
const Service = require('../models/Service');
const Payment = require('../models/Payment');
const sendEmail = require('../utils/sendEmail');
const { paymentReceiptEmail } = require('../utils/emailTemplates');
const { createCheckoutSession } = require('../services/paymentService');

// @desc    Create a Stripe checkout session for an existing order
// @route   POST /api/payment/create-checkout-session
// @access  Private/Customer
const createCheckout = asyncHandler(async (req, res) => {
  const { orderId } = req.body;

  const order = await Order.findOne({ _id: orderId, customerId: req.user._id });
  if (!order) {
    res.status(404);
    throw new Error('Order not found');
  }

  const service = await Service.findById(order.serviceId);

  const session = await createCheckoutSession({ service, order, customerEmail: req.user.email });

  await Payment.create({
    orderId: order._id,
    stripeSessionId: session.id,
    amount: order.amount,
    status: 'pending',
  });

  res.json({ success: true, url: session.url, sessionId: session.id });
});

// @desc    Stripe webhook — confirms payment and updates order/payment records
// @route   POST /api/payment/webhook
// @access  Public (verified via Stripe signature)
const stripeWebhook = asyncHandler(async (req, res) => {
  const sig = req.headers['stripe-signature'];
  let event;

  try {
    event = stripe.webhooks.constructEvent(req.body, sig, process.env.STRIPE_WEBHOOK_SECRET);
  } catch (err) {
    return res.status(400).send(`Webhook signature verification failed: ${err.message}`);
  }

  if (event.type === 'checkout.session.completed') {
    const session = event.data.object;

    const payment = await Payment.findOne({ stripeSessionId: session.id });
    if (payment) {
      payment.status = 'paid';
      payment.stripePaymentIntentId = session.payment_intent;
      await payment.save();

      const order = await Order.findById(payment.orderId).populate('customerId', 'name email');
      if (order) {
        order.status = 'confirmed';
        order.paymentId = payment._id;
        await order.save();

        sendEmail({
          to: order.customerId.email,
          subject: 'Payment Receipt',
          html: paymentReceiptEmail(order.customerId.name, payment.amount, order._id),
        });
      }
    }
  }

  res.json({ received: true });
});

module.exports = { createCheckout, stripeWebhook };
