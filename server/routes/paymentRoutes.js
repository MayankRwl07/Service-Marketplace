const express = require('express');
const { createCheckout } = require('../controllers/paymentController');
const { protect, authorize } = require('../middleware/authMiddleware');

const router = express.Router();

// NOTE: /api/payment/webhook is mounted separately in app.js with express.raw()
// (ahead of express.json()) because Stripe requires the raw body for
// signature verification. It is intentionally not defined here.
router.post('/create-checkout-session', protect, authorize('customer'), createCheckout);

module.exports = router;
