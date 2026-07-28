const express = require('express');
const { createReview, getServiceReviews } = require('../controllers/reviewController');
const { protect, authorize } = require('../middleware/authMiddleware');

const router = express.Router();

router.post('/', protect, authorize('customer'), createReview);
router.get('/:serviceId', getServiceReviews);

module.exports = router;
