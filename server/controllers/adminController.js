const asyncHandler = require('express-async-handler');
const User = require('../models/User');
const Merchant = require('../models/Merchant');
const Service = require('../models/Service');
const Order = require('../models/Order');
const Review = require('../models/Review');
const Category = require('../models/Category');

// @desc    Get platform-wide dashboard analytics
// @route   GET /api/admin/analytics
// @access  Private/Admin
const getDashboardStats = asyncHandler(async (req, res) => {
  const [totalUsers, totalMerchants, totalServices, totalOrders, revenueAgg, recentOrders, recentUsers] =
    await Promise.all([
      User.countDocuments({ role: 'customer' }),
      User.countDocuments({ role: 'merchant' }),
      Service.countDocuments(),
      Order.countDocuments(),
      Order.aggregate([
        { $match: { status: 'completed' } },
        { $group: { _id: null, total: { $sum: '$amount' } } },
      ]),
      Order.find().sort('-createdAt').limit(5).populate('customerId', 'name').populate('serviceId', 'title'),
      User.find().sort('-createdAt').limit(5).select('name email role createdAt'),
    ]);

  res.json({
    success: true,
    analytics: {
      totalUsers,
      totalMerchants,
      totalServices,
      totalOrders,
      totalRevenue: revenueAgg[0]?.total || 0,
      recentOrders,
      recentUsers,
    },
  });
});

// @desc    Get all users (with optional role filter)
// @route   GET /api/admin/users
// @access  Private/Admin
const getAllUsers = asyncHandler(async (req, res) => {
  const filter = req.query.role ? { role: req.query.role } : {};
  const users = await User.find(filter).sort('-createdAt');
  res.json({ success: true, count: users.length, users });
});

// @desc    Deactivate/delete a user account
// @route   DELETE /api/admin/users/:id
// @access  Private/Admin
const deleteUser = asyncHandler(async (req, res) => {
  const user = await User.findById(req.params.id);
  if (!user) {
    res.status(404);
    throw new Error('User not found');
  }
  await user.deleteOne();
  res.json({ success: true, message: 'User deleted successfully' });
});

// @desc    Get all merchants (with approval status)
// @route   GET /api/admin/merchants
// @access  Private/Admin
const getAllMerchants = asyncHandler(async (req, res) => {
  const merchants = await Merchant.find().populate('userId', 'name email phone').sort('-createdAt');
  res.json({ success: true, count: merchants.length, merchants });
});

// @desc    Approve or reject a merchant
// @route   PUT /api/admin/merchants/:id/approve
// @access  Private/Admin
const approveMerchant = asyncHandler(async (req, res) => {
  const merchant = await Merchant.findByIdAndUpdate(
    req.params.id,
    { isApproved: req.body.isApproved },
    { new: true }
  );
  if (!merchant) {
    res.status(404);
    throw new Error('Merchant not found');
  }
  res.json({ success: true, merchant });
});

// @desc    Get all orders on the platform
// @route   GET /api/admin/orders
// @access  Private/Admin
const getAllOrders = asyncHandler(async (req, res) => {
  const orders = await Order.find()
    .populate('customerId', 'name email')
    .populate('merchantId', 'businessName')
    .populate('serviceId', 'title')
    .sort('-createdAt');
  res.json({ success: true, count: orders.length, orders });
});

// @desc    Delete an inappropriate review
// @route   DELETE /api/admin/reviews/:id
// @access  Private/Admin
const deleteReview = asyncHandler(async (req, res) => {
  const review = await Review.findById(req.params.id);
  if (!review) {
    res.status(404);
    throw new Error('Review not found');
  }
  await review.deleteOne();
  res.json({ success: true, message: 'Review deleted successfully' });
});

// @desc    Manage service categories
// @route   GET/POST /api/admin/categories
// @access  Private/Admin
const getCategories = asyncHandler(async (req, res) => {
  const categories = await Category.find().sort('name');
  res.json({ success: true, categories });
});

const createCategory = asyncHandler(async (req, res) => {
  const { name, icon } = req.body;
  const slug = name.toLowerCase().trim().replace(/\s+/g, '-');
  const category = await Category.create({ name, slug, icon });
  res.status(201).json({ success: true, category });
});

const deleteCategory = asyncHandler(async (req, res) => {
  await Category.findByIdAndDelete(req.params.id);
  res.json({ success: true, message: 'Category deleted successfully' });
});

module.exports = {
  getDashboardStats,
  getAllUsers,
  deleteUser,
  getAllMerchants,
  approveMerchant,
  getAllOrders,
  deleteReview,
  getCategories,
  createCategory,
  deleteCategory,
};
