const express = require('express');
const {
  upsertMerchantProfile,
  getMerchantProfile,
  getMerchantServices,
  getMerchantOrders,
  updateOrderStatus,
  updateAvailability,
  getMerchantAnalytics,
} = require('../controllers/merchantController');
const { protect, authorize } = require('../middleware/authMiddleware');
const upload = require('../middleware/uploadMiddleware');

const router = express.Router();

router.use(protect, authorize('merchant'));

router.route('/profile').get(getMerchantProfile).post(upload.array('images', 5), upsertMerchantProfile);
router.get('/services', getMerchantServices);
router.get('/orders', getMerchantOrders);
router.put('/orders/:id/status', updateOrderStatus);
router.put('/availability', updateAvailability);
router.get('/analytics', getMerchantAnalytics);

module.exports = router;
