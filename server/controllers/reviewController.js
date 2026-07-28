const asyncHandler = require('express-async-handler');
const Review = require('../models/Review');
const Order = require('../models/Order');
const Service = require('../models/Service');
const Merchant = require('../models/Merchant');

// Recalculates and persists the average rating for a service and its merchant.
const recalculateRatings = async (serviceId, merchantId) => {
  const serviceAgg = await Review.aggregate([
    { $match: { serviceId } },
    { $group: { _id: null, avg: { $avg: '$rating' }, count: { $sum: 1 } } },
  ]);
  const merchantAgg = await Review.aggregate([
    { $match: { merchantId } },
    { $group: { _id: null, avg: { $avg: '$rating' }, count: { $sum: 1 } } },
  ]);

  await Service.findByIdAndUpdate(serviceId, {
    rating: serviceAgg[0]?.avg || 0,
    numReviews: serviceAgg[0]?.count || 0,
  });
  await Merchant.findByIdAndUpdate(merchantId, {
    rating: merchantAgg[0]?.avg || 0,
    numReviews: merchantAgg[0]?.count || 0,
  });
};

// @desc    Leave a review for a completed order
// @route   POST /api/reviews
// @access  Private/Customer
const createReview = asyncHandler(async (req, res) => {
  const { orderId, rating, comment } = req.body;

  const order = await Order.findOne({ _id: orderId, customerId: req.user._id });
  if (!order) {
    res.status(404);
    throw new Error('Order not found');
  }
  if (order.status !== 'completed') {
    res.status(400);
    throw new Error('You can only review completed orders');
  }

  const review = await Review.create({
    customerId: req.user._id,
    merchantId: order.merchantId,
    serviceId: order.serviceId,
    orderId: order._id,
    rating,
    comment,
  });

  await recalculateRatings(order.serviceId, order.merchantId);

  res.status(201).json({ success: true, review });
});

// @desc    Get all reviews for a service
// @route   GET /api/reviews/:serviceId
// @access  Public
const getServiceReviews = asyncHandler(async (req, res) => {
  const reviews = await Review.find({ serviceId: req.params.serviceId, isFlagged: false })
    .populate('customerId', 'name profileImage')
    .sort('-createdAt');

  res.json({ success: true, count: reviews.length, reviews });
});

module.exports = { createReview, getServiceReviews };
