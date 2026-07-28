const asyncHandler = require('express-async-handler');
const Order = require('../models/Order');
const Service = require('../models/Service');
const sendEmail = require('../utils/sendEmail');
const { bookingConfirmationEmail } = require('../utils/emailTemplates');

// @desc    Create a new booking/order (pending payment)
// @route   POST /api/orders
// @access  Private/Customer
const createOrder = asyncHandler(async (req, res) => {
  const { serviceId, bookingDate, address, notes } = req.body;

  const service = await Service.findById(serviceId);
  if (!service || !service.isAvailable) {
    res.status(404);
    throw new Error('Service not found or currently unavailable');
  }

  const order = await Order.create({
    customerId: req.user._id,
    merchantId: service.merchantId,
    serviceId: service._id,
    bookingDate,
    address,
    notes,
    amount: service.price,
    status: 'pending',
  });

  sendEmail({
    to: req.user.email,
    subject: 'Booking Received',
    html: bookingConfirmationEmail(req.user.name, service.title, bookingDate),
  });

  res.status(201).json({ success: true, order });
});

// @desc    Get orders for the logged-in customer
// @route   GET /api/orders
// @access  Private/Customer
const getMyOrders = asyncHandler(async (req, res) => {
  const orders = await Order.find({ customerId: req.user._id })
    .populate('serviceId', 'title price images')
    .populate({ path: 'merchantId', select: 'businessName city' })
    .sort('-createdAt');

  res.json({ success: true, count: orders.length, orders });
});

// @desc    Get a single order by id (owner or admin only)
// @route   GET /api/orders/:id
// @access  Private
const getOrderById = asyncHandler(async (req, res) => {
  const order = await Order.findById(req.params.id).populate('serviceId').populate('merchantId');

  if (!order) {
    res.status(404);
    throw new Error('Order not found');
  }

  const isOwner = order.customerId.toString() === req.user._id.toString();
  if (!isOwner && req.user.role !== 'admin') {
    res.status(403);
    throw new Error('Not authorized to view this order');
  }

  res.json({ success: true, order });
});

// @desc    Cancel an order (customer-initiated, only while pending/confirmed)
// @route   PUT /api/orders/:id/cancel
// @access  Private/Customer
const cancelOrder = asyncHandler(async (req, res) => {
  const order = await Order.findOne({ _id: req.params.id, customerId: req.user._id });

  if (!order) {
    res.status(404);
    throw new Error('Order not found');
  }

  if (!['pending', 'confirmed'].includes(order.status)) {
    res.status(400);
    throw new Error('This order can no longer be cancelled');
  }

  order.status = 'cancelled';
  await order.save();
  res.json({ success: true, order });
});

module.exports = { createOrder, getMyOrders, getOrderById, cancelOrder };
