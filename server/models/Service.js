const mongoose = require('mongoose');

const serviceSchema = new mongoose.Schema(
  {
    merchantId: { type: mongoose.Schema.Types.ObjectId, ref: 'Merchant', required: true },
    title: { type: String, required: [true, 'Service title is required'], trim: true },
    description: { type: String, required: [true, 'Service description is required'] },
    price: { type: Number, required: [true, 'Price is required'], min: 0 },
    duration: { type: Number, required: [true, 'Duration in minutes is required'], min: 1 },
    images: [
      {
        url: String,
        publicId: String,
      },
    ],
    category: { type: String, required: true, index: true },
    isAvailable: { type: Boolean, default: true },
    rating: { type: Number, default: 0 },
    numReviews: { type: Number, default: 0 },
  },
  { timestamps: true }
);

serviceSchema.index({ title: 'text', description: 'text', category: 'text' });

module.exports = mongoose.model('Service', serviceSchema);
