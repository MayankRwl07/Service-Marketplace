const asyncHandler = require('express-async-handler');
const Service = require('../models/Service');
const Merchant = require('../models/Merchant');
const ApiFeatures = require('../utils/apiFeatures');
const { uploadToCloudinary, deleteFromCloudinary } = require('../services/uploadService');

// @desc    Get all services with search, filter, sort, pagination
// @route   GET /api/services
// @access  Public
const getServices = asyncHandler(async (req, res) => {
  const baseQuery = Service.find({ isAvailable: true }).populate('merchantId', 'businessName city state rating');

  const features = new ApiFeatures(baseQuery, req.query).search(['title', 'description', 'category']).filter().sort().paginate();

  const services = await features.query;
  const total = await Service.countDocuments({ isAvailable: true });

  res.json({ success: true, count: services.length, total, services });
});

// @desc    Get a single service by id
// @route   GET /api/services/:id
// @access  Public
const getServiceById = asyncHandler(async (req, res) => {
  const service = await Service.findById(req.params.id).populate('merchantId', 'businessName city state rating images');
  if (!service) {
    res.status(404);
    throw new Error('Service not found');
  }
  res.json({ success: true, service });
});

// @desc    Create a new service listing
// @route   POST /api/services
// @access  Private/Merchant
const createService = asyncHandler(async (req, res) => {
  const merchant = await Merchant.findOne({ userId: req.user._id });
  if (!merchant) {
    res.status(400);
    throw new Error('Please create your merchant profile before adding services');
  }

  const { title, description, price, duration, category } = req.body;

  let images = [];
  if (req.files && req.files.length) {
    images = await Promise.all(req.files.map((f) => uploadToCloudinary(f.path, 'services')));
  }

  const service = await Service.create({
    merchantId: merchant._id,
    title,
    description,
    price,
    duration,
    category,
    images,
  });

  res.status(201).json({ success: true, service });
});

// @desc    Update a service listing
// @route   PUT /api/services/:id
// @access  Private/Merchant
const updateService = asyncHandler(async (req, res) => {
  const merchant = await Merchant.findOne({ userId: req.user._id });
  const service = await Service.findOne({ _id: req.params.id, merchantId: merchant?._id });

  if (!service) {
    res.status(404);
    throw new Error('Service not found or you do not own this listing');
  }

  const { title, description, price, duration, category, isAvailable } = req.body;
  Object.assign(service, {
    title: title ?? service.title,
    description: description ?? service.description,
    price: price ?? service.price,
    duration: duration ?? service.duration,
    category: category ?? service.category,
    isAvailable: isAvailable ?? service.isAvailable,
  });

  if (req.files && req.files.length) {
    const uploads = await Promise.all(req.files.map((f) => uploadToCloudinary(f.path, 'services')));
    service.images.push(...uploads);
  }

  await service.save();
  res.json({ success: true, service });
});

// @desc    Delete a service listing
// @route   DELETE /api/services/:id
// @access  Private/Merchant
const deleteService = asyncHandler(async (req, res) => {
  const merchant = await Merchant.findOne({ userId: req.user._id });
  const service = await Service.findOne({ _id: req.params.id, merchantId: merchant?._id });

  if (!service) {
    res.status(404);
    throw new Error('Service not found or you do not own this listing');
  }

  await Promise.all(service.images.map((img) => deleteFromCloudinary(img.publicId)));
  await service.deleteOne();

  res.json({ success: true, message: 'Service deleted successfully' });
});

module.exports = { getServices, getServiceById, createService, updateService, deleteService };
