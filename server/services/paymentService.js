const stripe = require('../config/stripe');

// Creates a Stripe Checkout session for a single service booking.
const createCheckoutSession = async ({ service, order, customerEmail }) => {
  const session = await stripe.checkout.sessions.create({
    payment_method_types: ['card'],
    mode: 'payment',
    customer_email: customerEmail,
    line_items: [
      {
        price_data: {
          currency: 'usd',
          product_data: { name: service.title, description: service.description?.slice(0, 200) },
          unit_amount: Math.round(order.amount * 100),
        },
        quantity: 1,
      },
    ],
    metadata: { orderId: order._id.toString() },
    success_url: `${process.env.CLIENT_URL}/checkout/success?session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${process.env.CLIENT_URL}/checkout/cancel`,
  });
  return session;
};

module.exports = { createCheckoutSession };
