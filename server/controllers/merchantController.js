const asyncHandler = require('express-async-handler');
const Merchant = require('../models/Merchant');
const Service = require('../models/Service');
const Order = require('../models/Order');
const { uploadToCloudinary, deleteFromCloudinary } = require('../services/uploadService');

// @desc    Create or update the logged-in merchant's business profile
// @route   POST /api/merchant/profile
// @access  Private/Merchant
const upsertMerchantProfile = asyncHandler(async (req, res) => {
  const { businessName, description, category, address, city, state } = req.body;

  let merchant = await Merchant.findOne({ userId: req.user._id });

  if (merchant) {
    Object.assign(merchant, { businessName, description, category, address, city, state });
  } else {
    merchant = new Merchant({
      userId: req.user._id,
      businessName,
      description,
      category,
      address,
      city,
      state,
    });
  }

  if (req.files && req.files.length) {
    const uploads = await Promise.all(req.files.map((f) => uploadToCloudinary(f.path, 'merchants')));
    merchant.images.push(...uploads);
  }

  await merchant.save();
  res.status(200).json({ success: true, merchant });
});

// @desc    Get the logged-in merchant's business profile
// @route   GET /api/merchant/profile
// @access  Private/Merchant
const getMerchantProfile = asyncHandler(async (req, res) => {
  const merchant = await Merchant.findOne({ userId: req.user._id }).populate('userId', 'name email phone');
  if (!merchant) {
    res.status(404);
    throw new Error('Merchant profile not found, please create one first');
  }
  res.json({ success: true, merchant });
});

// @desc    Get all services belonging to the logged-in merchant
// @route   GET /api/merchant/services
// @access  Private/Merchant
const getMerchantServices = asyncHandler(async (req, res) => {
  const merchant = await Merchant.findOne({ userId: req.user._id });
  if (!merchant) {
    res.status(404);
    throw new Error('Merchant profile not found');
  }
  const services = await Service.find({ merchantId: merchant._id }).sort('-createdAt');
  res.json({ success: true, count: services.length, services });
});

// @desc    Get orders for the logged-in merchant
// @route   GET /api/merchant/orders
// @access  Private/Merchant
const getMerchantOrders = asyncHandler(async (req, res) => {
  const merchant = await Merchant.findOne({ userId: req.user._id });
  if (!merchant) {
    res.status(404);
    throw new Error('Merchant profile not found');
  }
  const orders = await Order.find({ merchantId: merchant._id })
    .populate('customerId', 'name email phone')
    .populate('serviceId', 'title price')
    .sort('-createdAt');
  res.json({ success: true, count: orders.length, orders });
});

// @desc    Update the status of an order (confirm, complete, cancel, etc.)
// @route   PUT /api/merchant/orders/:id/status
// @access  Private/Merchant
const updateOrderStatus = asyncHandler(async (req, res) => {
  const { status } = req.body;
  const merchant = await Merchant.findOne({ userId: req.user._id });
  const order = await Order.findOne({ _id: req.params.id, merchantId: merchant?._id });

  if (!order) {
    res.status(404);
    throw new Error('Order not found for this merchant');
  }

  order.status = status;
  await order.save();
  res.json({ success: true, order });
});

// @desc    Toggle merchant availability (open/closed for new bookings)
// @route   PUT /api/merchant/availability
// @access  Private/Merchant
const updateAvailability = asyncHandler(async (req, res) => {
  const merchant = await Merchant.findOneAndUpdate(
    { userId: req.user._id },
    { availability: req.body.availability },
    { new: true }
  );
  if (!merchant) {
    res.status(404);
    throw new Error('Merchant profile not found');
  }
  res.json({ success: true, merchant });
});

// @desc    Get dashboard analytics summary for the merchant
// @route   GET /api/merchant/analytics
// @access  Private/Merchant
const getMerchantAnalytics = asyncHandler(async (req, res) => {
  const merchant = await Merchant.findOne({ userId: req.user._id });
  if (!merchant) {
    res.status(404);
    throw new Error('Merchant profile not found');
  }

  const [totalServices, totalOrders, revenueAgg, statusBreakdown] = await Promise.all([
    Service.countDocuments({ merchantId: merchant._id }),
    Order.countDocuments({ merchantId: merchant._id }),
    Order.aggregate([
      { $match: { merchantId: merchant._id, status: 'completed' } },
      { $group: { _id: null, total: { $sum: '$amount' } } },
    ]),
    Order.aggregate([{ $match: { merchantId: merchant._id } }, { $group: { _id: '$status', count: { $sum: 1 } } }]),
  ]);

  res.json({
    success: true,
    analytics: {
      totalServices,
      totalOrders,
      totalRevenue: revenueAgg[0]?.total || 0,
      statusBreakdown,
      rating: merchant.rating,
    },
  });
});

module.exports = {
  upsertMerchantProfile,
  getMerchantProfile,
  getMerchantServices,
  getMerchantOrders,
  updateOrderStatus,
  updateAvailability,
  getMerchantAnalytics,
};
